import { NextRequest } from "next/server";
import {
  AccessToken,
  AccessTokenOptions,
  VideoGrant,
} from "livekit-server-sdk";
import { AgentDispatchClient } from "livekit-server-sdk";
import { NextResponse } from "next/server";
import { nanoid } from "nanoid";
import { generateObject } from "ai";
import { openai } from "@ai-sdk/openai";
import { getVoiceStyle } from "@/lib/prompts";
import { z } from "zod";
import {simulationPrompt} from "@/lib/prompts";

export const runtime = "nodejs";
export const revalidate = 0;

const agentName = `SIMULATION_AGENT`;

const API_KEY = process.env.LIVEKIT_API_KEY;
const API_SECRET = process.env.LIVEKIT_API_SECRET;
const LIVEKIT_URL = process.env.LIVEKIT_URL;


export type ConnectionDetails = {
  serverUrl: string;
  roomName: string;
  participantName: string;
  participantToken: string;
};

export async function POST(request: NextRequest, response: NextResponse) {
  try {
    const stationInformation = await request.json();

    const { script, ideas, concerns, expectations, keyInfo, relevantKnowledge, diagnosis, email } = stationInformation;

    console.log("stationInformation: ", stationInformation);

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
         sex: z.string(),
         voice: z.enum([
           "alloy",
           "ash",
           "ballad",
           "coral",
           "echo",
           "sage",
           "shimmer",
         ]),
       }),
     });
    
    const { voice, style } = object;

    console.log("voice stuff: ", object);
    
    const instructions = simulationPrompt(
      {
        script,
        ideas,
        concerns,
        expectations,
        keyInfo,
        relevantKnowledge,
        diagnosis,
      },
      style
    );

    // Validate environment variables
    if (!process.env.LIVEKIT_URL) {
      throw new Error("LIVEKIT_URL is not defined");
    }
    if (!process.env.LIVEKIT_API_KEY) {
      throw new Error("LIVEKIT_API_KEY is not defined");
    }
    if (!process.env.LIVEKIT_API_SECRET) {
      throw new Error("LIVEKIT_API_SECRET is not defined");
    }

    const participantIdentity = email;
      
    const roomName = `room_${nanoid(10)}`;

    const participantToken = await createParticipantToken(
      { identity: participantIdentity },
      roomName
    );

    await createExplicitDispatch(roomName, agentName, {
      instructions,
      voice,
    });

    const data = {
      serverUrl: process.env.LIVEKIT_URL,
      roomName,
      participantToken,
      participantName: participantIdentity,
    };

    const headers = new Headers({
      "Cache-Control": "no-store",
    });

    return NextResponse.json(data, { headers });
  } catch (error) {
    console.error(error);
    const message = error instanceof Error ? error.message : String(error);
    return new NextResponse(message, { status: 500 });
  }
}



function createParticipantToken(
  userInfo: AccessTokenOptions,
  roomName: string
) {
  const at = new AccessToken(API_KEY, API_SECRET, {
    ...userInfo,
    ttl: "15m",
  });
  const grant: VideoGrant = {
    room: roomName,
    roomJoin: true,
    canPublish: true,
    canPublishData: true,
    canSubscribe: true,
  };
  at.addGrant(grant);
  return at.toJwt();
}

async function createExplicitDispatch(
  roomName: string,
  agentName: string,
  metadata: {
    instructions: string;
    voice: string;
  }
) {
  const agentDispatchClient = new AgentDispatchClient(
    LIVEKIT_URL!,
    API_KEY,
    API_SECRET
  );


  const dispatch = await agentDispatchClient.createDispatch(
    roomName,
    agentName,
    {
      metadata: JSON.stringify(metadata),
    }
  );
  console.log("created dispatch", dispatch);

  const dispatches = await agentDispatchClient.listDispatch(roomName);
  console.log(`there are ${dispatches.length} dispatches in ${roomName}`);
}
