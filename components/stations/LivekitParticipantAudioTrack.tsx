import { BarVisualizer } from "@livekit/components-react";

export default function WaveformBars({ track, participant   }) {

  if (!track) return null;

  const localMicTrack = track.find(
  (ref) => ref.participant.identity === participant.identity
);

console.log("localMicTrack: ", localMicTrack);
  return (
    <BarVisualizer
      barCount={5}
      trackRef={localMicTrack}
      className="user-visualizer"
      options={{ minHeight: 24 }}
    />
  );
}