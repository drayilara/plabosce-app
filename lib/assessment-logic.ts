import OpenAI from "openai";
import { getStationForAssessment } from "@/lib/db/dev";
import { insertCompletedSession, addStationAttempt } from "@/lib/db/prod";
import { createAssessmentPrompt } from "@/lib/prompts";
import {
  GENERIC_ASS_CRITERIA,
  openaiJsonSchemaForAssOutput,
} from "@/lib/constants";
import extractAssData from "@/lib/extractAssData";

const openai = new OpenAI();
const MODEL_ID = "gpt-4o-mini-2024-07-18";

/**
 * Performs the complete station assessment process.
 * This function is designed to be reusable by both primary and background functions.
 * @param payload The assessment data, including station, user, conversation, etc.
 * @returns An object containing the new session ID.
 */
export async function runFullAssessment(payload: any, location: string) {
  const { station, module, conversation, user, timeSpent, request_id } =
    payload;

  console.log(`Executing assessment logic for request: ${request_id}`);

  // 1. Fetch station data from the database
  const data = await getStationForAssessment(station);

  // 2. Create the detailed prompt for the AI model
  const prompt = createAssessmentPrompt(
    /* @ts-ignore */
    { ...data, genericAssessmentCriteria: GENERIC_ASS_CRITERIA },
    conversation,
    payload.time, // Assuming 'time' is in the payload
    timeSpent
  );

  // 3. Call OpenAI for the assessment, measuring inference time
  console.time(`inferenceTimeFor_${location}_${request_id}`);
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
  console.timeEnd(`inferenceTimeFor_${location}_${request_id}`);

  // 4. Process the structured JSON response from the AI
  const assData = extractAssData(response);

  // 5. Insert the completed session results into the database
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

  // 6. Log the station attempt for the user
  await addStationAttempt(user, module, station);

  return { id };
}
