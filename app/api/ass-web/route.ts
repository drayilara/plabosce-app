import OpenAI from "openai";
import { NextRequest, NextResponse } from "next/server";
import { getStationForAssessment } from "@/lib/db/dev";
import { createAssessmentPrompt } from "@/lib/prompts";
import {
  GENERIC_ASS_CRITERIA,
  ASS_OUTPUT_SCHEMA,
  openaiJsonSchemaForAssOutput,
} from "@/lib/constants";

const openai = new OpenAI();

export async function POST(req: NextRequest) {
  try {
      const { id, conversation } = await req.json();
      
      const data = await getStationForAssessment(id);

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
            conversation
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
        },
      ],
      tool_choice: "required",
    });

    return NextResponse.json(response, { status: 200 });
  } catch (error) {
    console.error("Assessment error", error);
    return NextResponse.json(
      { error: "Failed to complete assessment" },
      { status: 500 }
    );
  }
}
