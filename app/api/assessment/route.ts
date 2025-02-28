import {NextRequest, NextResponse} from "next/server";
import { getStationForAssessment } from "@/lib/db/dev";
import {GENERIC_ASS_CRITERIA, ASS_OUTPUT_SCHEMA} from "@/lib/constants";
import { createAssessmentPrompt } from "@/lib/prompts";
import { openai } from "@ai-sdk/openai";
import { generateObject } from "ai";
import { createClient } from "@/lib/supabaseServer";
import { cookies } from "next/headers";

export async function POST(req: NextRequest) {
  try {

      const supabase = createClient(cookies)
      const {id, conversation} = await req.json();

      const data = await getStationForAssessment(id, supabase);

      const result = await generateObject({
        model: openai("gpt-4.5-preview-2025-02-27", {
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

    return NextResponse.json(result.object[0], { status: 200 });
  } catch (error) {
    console.error("Assessment error", error);
    return NextResponse.json(
      { error: "Failed to complete assessment" },
      { status: 500 }
    );
  }
}
