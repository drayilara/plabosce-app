export default function transformTranscript(segments) {
  if (!Array.isArray(segments) || segments.length === 0) return [];
  
  const start = Math.min(...segments.map(s => s.firstReceivedTime));
  
  return segments.map(({ id, role, text, firstReceivedTime }) => {
    const deltaMs = firstReceivedTime - start;
    const totalSeconds = Math.floor(deltaMs / 1000);
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    const time = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
    return { id, role, text, time };
  });
}
