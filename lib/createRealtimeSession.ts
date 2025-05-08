import { REALTIME_MODEL, REALTIME_SESSION_URL, voices } from "./constants";
import {
  simulationPrompt,
} from "@/lib/prompts";
import  getRandomVoice  from "./getRandomVoice";



export async function createRealtimeSession(stationInformation, voiceInstruction, voice) {
  try {
    const instructions = simulationPrompt(stationInformation, voiceInstruction);

    const response = await fetch(REALTIME_SESSION_URL, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: REALTIME_MODEL,
        turn_detection: {
          type: "server_vad",
          silence_duration_ms: 1000,
          create_response: true,
        },
        temperature: 0.6,
        modalities: ["text", "audio"],
        instructions,
        voice,
        input_audio_transcription: {
          model: "whisper-1",
          language: "en",
          prompt:
            "You are a helpful assistant that converts audio to text. Respond with verbatim text and ensure that your response is always in english and no other language.",
        },
      }),
    });
    if (!response.ok) {
      const errorText = await response.text();
      throw new Error("Failed to create session: " + errorText);
    }
    return await response.json();
  } catch (error) {
    console.error("Error creating realtime session:", error);
    throw error;
  }
}



export default createRealtimeSession;