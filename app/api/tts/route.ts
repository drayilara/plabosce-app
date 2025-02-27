import { NextResponse } from "next/server";
import { ElevenLabsClient } from 'elevenlabs';

export async function GET(request: Request) {
  const url = new URL(request.url);
  const text = url.searchParams.get('text');

  if (!text) {
    return NextResponse.json({ error: 'Missing text parameter' }, { status: 400 });
  }

  const client = new ElevenLabsClient({
    apiKey: process.env.ELEVENLABS_API_KEY || "",
  });

  try {
    const audioStream = await client.textToSpeech.convertAsStream(
      "21m00Tcm4TlvDq8ikWAM",
      {
        text,
        model_id: "eleven_multilingual_v2",
      }
    );

    /* @ts-ignore */
    const response = new Response(audioStream, {
      headers: {
        "Content-Type": "audio/mpeg",
        "Transfer-Encoding": "chunked",
      },
    });

    return response;
  } catch (error) {
    console.error('TTS error:', error);
    return NextResponse.json({ error: 'TTS error' }, { status: 500 });
  }
}