import { BarVisualizer } from "@livekit/components-react";

export default function PatientPanel({agentState, audioTrack}) {
  return (
   <div className="h-[300px] w-full">
      <BarVisualizer
        state={agentState}
        barCount={5}
        trackRef={audioTrack}
        className="agent-visualizer"
        options={{ minHeight: 24 }}
      />
    </div>
  )
}