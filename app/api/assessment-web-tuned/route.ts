import OpenAI from "openai";
import { NextRequest, NextResponse } from "next/server";
import { getStationForAssessment } from "@/lib/db/dev";
import {insertCompletedSession, addStationAttempt} from "@/lib/db/prod";
import { createAssessmentPrompt } from "@/lib/prompts";
import {
  GENERIC_ASS_CRITERIA,
  openaiJsonSchemaForAssOutput,
} from "@/lib/constants";
import extractAssData from "@/lib/extractAssData";


const openai = new OpenAI();

export async function POST(req: NextRequest) {
  try {
    const { station, module, time, conversation, user, timeSpent } = await req.json();
       
    const data = await getStationForAssessment(station);

    const response = await openai.responses.create({
      model: "gpt-4o-2024-08-06",
      input: [
        {
          role: "system",
          content: createAssessmentPrompt(
            {
              ...data,
              genericAssessmentCriteria: GENERIC_ASS_CRITERIA,
            },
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
      tools: [
        {
          type: "web_search_preview",
          user_location: {
            type: "approximate",
            country: "GB",
            city: "London",
            region: "London"
        }
        },
      ],
      tool_choice: "required",
    });

    const assData = extractAssData(response);
    
    const id = await insertCompletedSession(assData, user, module, station, timeSpent, conversation);

    await addStationAttempt(user, module, station);

    return NextResponse.json({id}, { status: 200 }); 

    
  } catch (error) {
    console.error("Assessment error", error);
    return NextResponse.json(
      { error: "Failed to complete assessment" },
      { status: 500 }
    );
  }
}
