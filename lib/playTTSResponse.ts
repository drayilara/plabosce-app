// NEW: Helper function to play TTS response from your Next.js endpoint
export default async function playTTSResponse(text, audioContextRef) {
  const response = await fetch(`/api/tts?text=${encodeURIComponent(text)}`);
  const reader = response.body.getReader();
  let chunks = [];
  let done = false;
  while (!done) {
    const { done: doneReading, value } = await reader.read();
    if (doneReading) {
      done = true;
    } else {
      chunks.push(value);
    }
  }
  // Combine chunks into a single Uint8Array
  const totalLength = chunks.reduce((acc, curr) => acc + curr.length, 0);
  const audioData = new Uint8Array(totalLength);
  let offset = 0;
  for (const chunk of chunks) {
    audioData.set(chunk, offset);
    offset += chunk.length;
  }
  const decodedData = await audioContextRef.current.decodeAudioData(
    audioData.buffer
  );
  const source = audioContextRef.current.createBufferSource();
  source.buffer = decodedData;
  source.connect(audioContextRef.current.destination);
  source.start();
}
