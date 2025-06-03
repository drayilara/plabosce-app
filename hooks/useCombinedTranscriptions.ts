/* import {
  useTrackTranscription,
  useVoiceAssistant,
} from "@livekit/components-react";
import { useMemo } from "react";
import useLocalMicTrack from "./useLocalMicTrack";

export default function useCombinedTranscriptions() {
  const { agentTranscriptions } = useVoiceAssistant();

  const micTrackRef = useLocalMicTrack();
  const { segments: userTranscriptions } = useTrackTranscription(micTrackRef);

  const combinedTranscriptions = useMemo(() => {
    return [
      ...agentTranscriptions.map((val) => {
        return { ...val, role: "patient" };
      }),
      ...userTranscriptions.map((val) => {
        return { ...val, role: "doctor" };
      }),
    ].sort((a, b) => a.firstReceivedTime - b.firstReceivedTime);
  }, [agentTranscriptions, userTranscriptions]);

  return combinedTranscriptions;
}
 */

import {
  useTrackTranscription,
  useVoiceAssistant,
} from "@livekit/components-react";
import { useCallback, useMemo, useState } from "react";
import useLocalMicTrack from "./useLocalMicTrack";

export default function useCombinedTranscriptions() {
  // 1 . Raw transcription feeds
  const { agentTranscriptions } = useVoiceAssistant();            // patient side
  const micTrackRef = useLocalMicTrack();
  const { segments: userTranscriptions } = useTrackTranscription( // doctor side
    micTrackRef,
  );

  // 2 . Remember the “cut-off” indices from the last reset
  const [resetIndex, setResetIndex] = useState({
    agent: 0,
    user: 0,
  });

  // 3 . Public API: call to clear everything
  const resetTranscriptions = useCallback(() => {
    setResetIndex({
      agent: agentTranscriptions.length,
      user: userTranscriptions.length,
    });
  }, [agentTranscriptions.length, userTranscriptions.length]);

  // 4 . Merge and sort only the segments that arrived **after** the reset
  const combinedTranscriptions = useMemo(() => {
    const patientSegs = agentTranscriptions
      .slice(resetIndex.agent)
      .map((seg) => ({ ...seg, role: "patient" }));

    const doctorSegs = userTranscriptions
      .slice(resetIndex.user)
      .map((seg) => ({ ...seg, role: "doctor" }));

    return [...patientSegs, ...doctorSegs].sort(
      (a, b) => a.firstReceivedTime - b.firstReceivedTime,
    );
  }, [agentTranscriptions, userTranscriptions, resetIndex]);

  // 5 . Expose BOTH values
  return { combinedTranscriptions, resetTranscriptions };
}
