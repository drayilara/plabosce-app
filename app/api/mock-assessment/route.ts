import OpenAI from "openai";
import { NextRequest, NextResponse } from "next/server";
import { getStationForAssessment } from "@/lib/db/dev";
import { insertCompletedSession, addUniqueMockForUser, cacheMock, updateCachedMockSuccessStatus } from "@/lib/db/prod";
import { createAssessmentPrompt } from "@/lib/prompts";
import {
  GENERIC_ASS_CRITERIA,
  openaiJsonSchemaForAssOutput,
} from "@/lib/constants";
import extractAssData from "@/lib/extractAssData";
import { log } from "@/lib/slackLogger";
import { nanoid } from "nanoid";
import { createClient } from '@supabase/supabase-js';



/* - This endpoint executes in an average of 12.5s
- Sent in parallel but queued by open ai, hence station processing time increases linearly.
*/

const supabase = createClient(
  process.env.SERVER_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

const openai = new OpenAI();

const MODEL_ID = "gpt-4o-mini-2024-07-18";

const ENDPOINT_NAME = "/api/mocks/mock-assessment";

export async function POST(req: NextRequest) {
  // --- MODIFICATION: Start a high-resolution timer ---
  const startTime = performance.now();

  const request_id = `request_${nanoid(10)}`;

  let payload;

  try {
    payload = await req.json();

    const batchUserId = payload?.[0]?.user || "Unknown";
    const batchMockId = payload?.[0]?.mock || "Unknown";

    if (!Array.isArray(payload) || payload.length === 0) {
      await log({
        level: "warn",
        message: "Received invalid payload",
        context: {
          request_id,
          error: "Payload was not an array or was empty.",
        },
        endpoint: ENDPOINT_NAME,
      });
      return NextResponse.json(
        { error: "Invalid payload: body must be a non-empty array." },
        { status: 400 }
      );
    }

    const mockData = {
      db: supabase, 
      userId: batchUserId,
      success: false,
      mock: payload,
      mockId: batchMockId
    };

    const cacheResponse = await cacheMock(mockData);

    if (!cacheResponse.success) {
    console.error('Failed to cache mock:', cacheResponse.reason);
    log({
        level: "error",
        message: "Problem caching a mock at entry point",
        context: {
          request_id,
          reason: cacheResponse.reason,
          error: cacheResponse.error,
        },
        endpoint: ENDPOINT_NAME,
      });
    }

    const results = await Promise.allSettled(
      payload.map(async (item) => {
        const { station, module, time, conversation, user, timeSpent, mock } =
          item;

        try {
          if (!station || !user || !mock) {
            throw new Error(
              "Station item is missing required fields (station, user, or mock)."
            );
          }

          const data = await getStationForAssessment(station);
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

          const assData = extractAssData(response);

          const id = await insertCompletedSession(
            assData,
            user,
            module,
            station,
            timeSpent,
            mock,
            conversation,
            "mock_sessions"
          );

          return id; // Return the session ID on success
        } catch (error) {
          // Log the specific error for this station
          await log({
            level: "error",
            message: `Failed to process station: ${station}`,
            context: {
              request_id,
              stationId: station,
              userId: user,
              mockId: mock,
              errorMessage: error.message,
            },
            endpoint: ENDPOINT_NAME,
          });
          // Re-throw the error to ensure Promise.allSettled captures it as 'rejected'
          throw error;
        }
      })
    );

    // --- Process Batch Results ---
    const successful_sessions = results
      .filter((result) => result.status === "fulfilled")
      .map((result) => result.value);

    const failure_count = results.length - successful_sessions.length;

    if (successful_sessions.length > 0) {
      await addUniqueMockForUser(
        payload[0].user,
        payload[0].mock,
        successful_sessions
      );
    }

    // --- MODIFICATION: Calculate total duration before logging ---
    const totalDuration = ((performance.now() - startTime) / 1000).toFixed(2);

    // --- Final Summary Log ---
    const summaryMessage = `Mock batch process finished. ${successful_sessions.length}/${payload.length} stations succeeded.`;

    log({
      level: failure_count > 0 ? "warn" : "info",
      message: summaryMessage,
      context: {
        request_id,
        userId: batchUserId,
        mockId: batchMockId,
        successCount: successful_sessions.length,
        failureCount: failure_count,
        totalDurationSeconds: totalDuration,
      },
      endpoint: ENDPOINT_NAME,
    });

    const cachedMockUpdate = await updateCachedMockSuccessStatus({...mockData, success: true});

    if (!cachedMockUpdate.success) {

    console.error('Failed to update cached mock:', cachedMockUpdate.reason);

    log({
        level: "error",
        message: "Problem updating cached mock",
        context: {
          request_id,
          reason: cachedMockUpdate.reason,
          error: cachedMockUpdate.error,
        },
        endpoint: ENDPOINT_NAME,
      });
    }

    log({
        level: "info",
        message: "Mock processed successfully",
        context: {
          request_id,
          successCount: successful_sessions.length,
          failureCount: failure_count,
          user: batchUserId,
          mockId: batchMockId
        },
        endpoint: ENDPOINT_NAME,
      });

    return NextResponse.json(
      {
        done: true,
        successCount: successful_sessions.length,
        failureCount: failure_count,
      },
      { status: 200 }
    );
  } catch (error) {
    // --- MODIFICATION: Also log duration in the event of a catastrophic error ---
    const totalDuration = ((performance.now() - startTime) / 1000).toFixed(2);
    const batchUserId = payload?.[0]?.user || "Unknown";
    const batchMockId = payload?.[0]?.mock || "Unknown";

    log({
      level: "error",
      message: "Catastrophic error in mock assessment endpoint",
      context: {
        request_id,
        userId: batchUserId,
        mockId: batchMockId,
        errorMessage: error.message,
        errorStack: error.stack,
        timestamp: new Date().toISOString(),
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