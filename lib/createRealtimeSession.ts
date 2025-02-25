import { REALTIME_MODEL, REALTIME_URL } from "./constants";

export async function createRealtimeSession() {
  try {
    const apiKey = process.env.OPENAI_API_KEY;
    if (!apiKey) throw new Error("OPENAI_API_KEY not configured");
    const response = await fetch(
      REALTIME_URL,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: REALTIME_MODEL,
          modalities: ["text", "audio"],
          voice: "verse",
          input_audio_transcription: { model: "whisper-1" },
        }),
      }
    );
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