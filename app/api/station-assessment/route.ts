import OpenAI from "openai";
import { NextRequest, NextResponse } from "next/server";
import { getStationForAssessment } from "@/lib/db/dev";
import { insertCompletedSession, addStationAttempt } from "@/lib/db/prod";
import { createAssessmentPrompt } from "@/lib/prompts";
import {
  GENERIC_ASS_CRITERIA,
  openaiJsonSchemaForAssOutput,
} from "@/lib/constants";
import extractAssData from "@/lib/extractAssData";
import { log } from "@/lib/slackLogger"; // Assuming logger is in this path
import { nanoid } from "nanoid";

/**
 * =========================================
 * KEY CONCEPTS & PERFORMANCE NOTES
 * =========================================
 *
 * 1. **Cold Starts:** The first request to this endpoint after a period of inactivity will be significantly slower due to serverless function initialization (loading code, establishing DB connections, etc.). Subsequent "warm" requests are much faster.
 *
 * 2. **Non-Linear Scaling (Input Processing):** Inference time does NOT scale linearly with the length of the input conversation. A long conversation is only marginally slower than a short one because the model's Transformer architecture processes the entire input prompt in parallel.
 *
 * 3. **Output Generation is the Bottleneck:** While the input is processed in parallel, the AI generates the output JSON sequentially (token-by-token). This autoregressive generation step is the true bottleneck within the inference call and is the primary reason for the long processing time, regardless of input conversation size.
 *
 * 4. By managing the amount of token output, we have been able to get the total time down to 6s max - for the entire endpoint.
 *
 */

const openai = new OpenAI();
const MODEL_ID = "gpt-4o-mini-2024-07-18";
const ENDPOINT_NAME = "/api/assessment/station-assessment";

export async function POST(req: NextRequest) {
  const startTime = performance.now();
  const request_id = `request_${nanoid(10)}`;
  let payload;

  try {
    payload = await req.json();

    const { station, module, time, conversation, user, timeSpent } = payload;

    console.log("Data sent for single station assessment: ", payload)

    // 1. Fetch station data
    const data = await getStationForAssessment(station);

    // 2. Create AI prompt
    const prompt = createAssessmentPrompt(
      /* @ts-ignore */
      { ...data, genericAssessmentCriteria: GENERIC_ASS_CRITERIA },
      conversation,
      time,
      timeSpent
    );

    // 3. Call OpenAI for assessment
    const response = await openai.responses.create({
      model: MODEL_ID,
      input: [
        {
          role: "system",
          content: prompt,
        },
      ],
      text: {
        format: {
          type: "json_schema",
          name: "result",
          schema: openaiJsonSchemaForAssOutput,
        },
      },
    });

    // 4. Process the response
    const assData = extractAssData(response);

    // 5. Insert results into the database
    const id = await insertCompletedSession(
      assData,
      user,
      module,
      station,
      timeSpent,
      undefined,
      conversation,
      "completed_sessions"
    );

    // 6. Log the attempt
    await addStationAttempt(user, module, station);

    // --- Final Success Log ---
    const totalDuration = ((performance.now() - startTime) / 1000).toFixed(2);
    await log({
      level: "info",
      message: `Successfully completed assessment for station: ${station}`,
      context: {
        request_id,
        userId: user,
        stationId: station,
        sessionId: id,
        totalDurationSeconds: totalDuration,
      },
      endpoint: ENDPOINT_NAME,
    });

    return NextResponse.json({ id }, { status: 201 });
  } catch (error) {
    // --- Error Handling and Logging ---
    const totalDuration = ((performance.now() - startTime) / 1000).toFixed(2);
    // Safely get identifiers for the log, in case the payload itself was the issue
    const userId = payload?.user || "Unknown";
    const stationId = payload?.station || "Unknown";

    await log({
      level: "error",
      message: `Error during single station assessment for station: ${stationId}`,
      context: {
        request_id,
        userId: userId,
        stationId: stationId,
        errorMessage: error.message,
        errorStack: error.stack,
        totalDurationSeconds: totalDuration,
      },
      endpoint: ENDPOINT_NAME,
    });

    return NextResponse.json(
      { error: "Failed to complete assessment" },
      { status: 500 }
    );
  }
}