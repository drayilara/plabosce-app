import OpenAI from "openai";
import { getStationForAssessment } from "@/lib/db/dev";
import { insertCompletedSession, addUniqueMockForUser, updateCachedMockSuccessStatus } from "@/lib/db/prod";
import { createAssessmentPrompt } from "@/lib/prompts";
import {
  GENERIC_ASS_CRITERIA,
  openaiJsonSchemaForAssOutput,
} from "@/lib/constants";
import extractAssData from "@/lib/extractAssData";
import { log } from "@/lib/slackLogger";
import { createClient } from '@supabase/supabase-js';

const openai = new OpenAI();

const MODEL_ID = "gpt-4o-mini-2024-07-18";

const ENDPOINT_NAME = "/api/mock-assessment";


const db = createClient(
  process.env.SERVER_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

/**
 * Executes the full mock assessment for a batch of stations.
 * This is the core logic that will be raced against a timeout.
 * @param payload The array of station assessment data.
 * @param request_id A unique ID for logging and tracking.
 * @returns An object with the success and failure counts.
 */
export async function runFullMockAssessment(payload: any[], request_id: string) {
  const batchUserId = payload[0].user;
  const batchMockId = payload[0].mock;

  // Process all station assessments in parallel
  const results = await Promise.allSettled(
    payload.map(async (item) => {
      const { station, module, time, conversation, user, timeSpent, mock } = item;

      // This inner try/catch handles errors for individual stations
      try {
        if (!station || !user || !mock) {
          throw new Error("Station item is missing required fields (station, user, or mock).");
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
        await log({
          level: "error",
          message: `Failed to process individual station in mock: ${station}`,
          context: { request_id, stationId: station, userId: user, mockId: mock, errorMessage: error.message },
          endpoint: ENDPOINT_NAME,
        });
        // Re-throw to ensure Promise.allSettled captures it as 'rejected'
        throw error;
      }
    })
  );

  // --- Finalize DB Operations ---
  const successful_sessions = results
    .filter((result): result is PromiseFulfilledResult<any> => result.status === "fulfilled")
    .map((result) => result.value);

  const failure_count = results.length - successful_sessions.length;

  if (successful_sessions.length > 0) {
    await addUniqueMockForUser(batchUserId, batchMockId, successful_sessions);
  }

  await updateCachedMockSuccessStatus({db, userId: batchUserId, mockId: batchMockId, success: true });

  return {
    successCount: successful_sessions.length,
    failureCount: failure_count,
  };
}
