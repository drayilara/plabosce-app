import {NextRequest, NextResponse} from "next/server";
import { getStationForAssessment } from "@/lib/db/dev";
import {GENERIC_ASS_CRITERIA, ASS_OUTPUT_SCHEMA} from "@/lib/constants";
import { createAssessmentPrompt } from "@/lib/prompts";
import { openai } from "@ai-sdk/openai";
import { generateObject } from "ai";


export async function POST(req: NextRequest) {
  try {
      const {id, conversation} = await req.json();

      const data = await getStationForAssessment(id);

      const result = await generateObject({
        model: openai("gpt-4o-2024-08-06", {
          structuredOutputs: true,
        }),
        output: "array",
        schema: ASS_OUTPUT_SCHEMA,
        prompt: createAssessmentPrompt(
          {
            ...data,
            genericAssessmentCriteria: GENERIC_ASS_CRITERIA,
          },
          conversation
        ),
      });

      const response = {
        ...result.object[0],
        diagnosis: data.diagnosis
      }

      console.log("Response: ", response);

      return NextResponse.json(response, { status: 200 });
  } catch (error) {
    console.error("Assessment error", error);
    return NextResponse.json(
      { error: "Failed to complete assessment" },
      { status: 500 }
    );
  }
}
