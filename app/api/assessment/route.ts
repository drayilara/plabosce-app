/* @ts-nocheck */
import OpenAI from "openai";
import { NextRequest, NextResponse } from "next/server";
import { getStationForAssessment } from "@/lib/db/dev";
import { insertCompletedSession, addStationAttempt, addUniqueMockForUser } from "@/lib/db/prod";
import { createAssessmentPrompt } from "@/lib/prompts";
import { GENERIC_ASS_CRITERIA, openaiJsonSchemaForAssOutput } from "@/lib/constants";
import extractAssData from "@/lib/extractAssData";

/* some change to trigger redeployment */

const openai = new OpenAI();

export const maxDuration = 300;

export async function POST(req: NextRequest) {
  try {
    const payload = await req.json();
    switch (true) {
      case Array.isArray(payload): {
        const timeStart = performance.now();
        const session_ids = await Promise.all(
          payload.map(async (item) => {
            const { station, module, time, conversation, user, timeSpent, mock } = item;
            const data = await getStationForAssessment(station);
            const response = await openai.responses.create({
              model: "gpt-4o-mini-2024-07-18",
              input: [
                {
                  role: "system",
                  content: createAssessmentPrompt(
                    /* @ts-ignore */
                    { ...data, genericAssessmentCriteria: GENERIC_ASS_CRITERIA },
                    conversation,
                    time,
                    timeSpent
                  ),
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
            return id;
          })
        );

        const timeEnd = performance.now();
        console.log(`Call to complete assessment took ${(timeEnd - timeStart)/1000} seconds`);      
        await addUniqueMockForUser(payload[0].user, payload[0].mock, session_ids);
        return NextResponse.json({ done: true }, { status: 200 });
      }
      default: {
        const { station, module, time, conversation, user, timeSpent } = payload;
        const data = await getStationForAssessment(station);
        const response = await openai.responses.create({
          model: "gpt-4o-mini-2024-07-18",
          input: [
          
            {
              role: "system",
              content: createAssessmentPrompt(
                /* @ts-ignore */
                { ...data, genericAssessmentCriteria: GENERIC_ASS_CRITERIA },
                conversation,
                time,
                timeSpent
              ),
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
          undefined,
          conversation,
          "completed_sessions"
        );

        await addStationAttempt(user, module, station);

        console.log("inserted result id: ", id);

        return NextResponse.json({ id }, { status: 200 });
      }
    }
  } catch (error) {
    console.error("Assessment error", error);
    return NextResponse.json({ error: "Failed to complete assessment" }, { status: 500 });
  }
}
