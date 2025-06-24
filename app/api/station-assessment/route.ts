/* @ts-nocheck */
import OpenAI from "openai";
import { NextRequest, NextResponse } from "next/server";
import { getStationForAssessment } from "@/lib/db/dev";
import {
  insertCompletedSession,
  addStationAttempt,
} from "@/lib/db/prod";
import { createAssessmentPrompt } from "@/lib/prompts";
import {
  GENERIC_ASS_CRITERIA,
  openaiJsonSchemaForAssOutput,
} from "@/lib/constants";
import extractAssData from "@/lib/extractAssData";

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
 * 4. By managing the amount of token output, we have been able to get the total time down to 7.5s max.
 *
 */

const openai = new OpenAI();
const MODEL_ID = "gpt-4o-mini-2024-07-18";

export async function POST(req: NextRequest) {
    try {
    console.time("result")
    const payload = await req.json();

    const { station, module, time, conversation, user, timeSpent } = payload;

        const data = await getStationForAssessment(station);
        console.timeLog("result", "after fetching station")

    const prompt = createAssessmentPrompt(
      /* @ts-ignore */
      { ...data, genericAssessmentCriteria: GENERIC_ASS_CRITERIA },
      conversation,
      time,
      timeSpent
    );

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
    
        console.timeLog("result", "after inference");

        const assData = extractAssData(response);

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
        
    console.timeLog("result", "after inserting result");
        
    await addStationAttempt(user, module, station);
    
        console.timeLog("result", "after adding attempt");
        
        console.timeEnd("result")

    return NextResponse.json({ id }, { status: 201 });
      
  } catch (error) {
    console.error("Assessment error", error);
    return NextResponse.json(
      { error: "Failed to complete assessment" },
      { status: 500 }
    );
  }
}
