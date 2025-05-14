import { NextResponse, NextRequest } from "next/server";
import createRealtimeSession from "@/lib/createRealtimeSession";
import { generateObject } from "ai";
import { openai } from "@ai-sdk/openai";
import { getVoiceStyle } from "@/lib/prompts"
import { z } from 'zod';

export async function POST(req: NextRequest) {
  try {
    const stationInformation = await req.json();
    const {
      script,
      ideas,
      concerns,
      expectations,
    } = stationInformation;

    const { object } = await generateObject({
      model: openai("gpt-4o-mini"),
      prompt: getVoiceStyle({
        script,
        ideas,
        concerns,
        expectations,
      }),
      schema: z.object({
              style: z.string(),
              sex:  z.string(),
              voice: z.enum(['alloy','ash','ballad','coral','echo','sage','shimmer']),
            })
    });

    console.log("outupt from voice stying model: ", object)
    
    const data = await createRealtimeSession(stationInformation, object.style, object.voice);

    console.log("session data: ", data)

    return NextResponse.json(data, { status: 200 });
  } catch (error) {
    console.error("Session creation error:", error);
    return NextResponse.json(
      { error: "Failed to create session" },
      { status: 500 }
    );
  }
}
