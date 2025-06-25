
"use client"
import { useState, useEffect, useCallback } from "react"
import { RoomEvent } from "livekit-client"
import {
  useRoomContext,
  useVoiceAssistant,
  useLocalParticipant,
  useTracks,
  useMediaDeviceSelect,
  RoomAudioRenderer,
} from "@livekit/components-react"
import useMicAccess from "@/hooks/useMicAccess"
import useCombinedTranscriptions from "@/hooks/useCombinedTranscriptions"
import useCountdownTimer from "@/hooks/useCountdownTimerMock"
import { FREE_STATION_COUNT, onDeviceFailure } from "@/lib/constants"
import { toast } from "react-hot-toast"
import type { ConnectionDetails } from "@/app/api/agent-token/route"
import { useMutation } from "@tanstack/react-query"
import { useAuth } from "@/context/AuthContext";
import { usePathname } from 'next/navigation';


export default function useLiveKitStation(sessionTime: number, sessionData: any) {
  const room = useRoomContext()
  const { state: agentState, audioTrack } = useVoiceAssistant()
  const { microphoneTrack, localParticipant } = useLocalParticipant()
  const trackReferences = useTracks(["microphone"])
  const { devices, activeDeviceId, setActiveMediaDevice } =
    useMediaDeviceSelect({ kind: "audioinput" })
  const {combinedTranscriptions, resetTranscriptions} = useCombinedTranscriptions()
  const { micPermissionState, requestAccess } = useMicAccess();
  const [isLoadingRoomAndAgent, setIsLoadingRoomAndAgent] = useState(false);
  const [showMicOptions, setShowMicOptions] = useState(false);
  const { user } = useAuth();
  const path = usePathname()

  console.log("agents state from context: ", agentState);
  console.log("audioTrack from context: ", audioTrack);

  // countdown
  const {
    minutes,
    seconds,
    resetTimer,
    pauseTimer,
    resumeTimer,
    timeSpent,
    expired,
    startTimer,
  } = useCountdownTimer(sessionTime);
    
  const displayTime = `${String(minutes).padStart(2, "0")}m ${String(
    seconds
  ).padStart(2, "0")}s`
    
  const isMuted = microphoneTrack?.isMuted ?? false;

    /* @ts-ignore */
    const { mutateAsync } = useMutation({
      mutationFn: (data) =>
        fetch("/api/agent-token", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(data),
        }).then(async (res) => {
          if (!res.ok) {
            console.log("error: ", res);
            toast.error(
              "There was an error starting your session. Try refreshing the page."
            );
          }
          return res.json();
        }),
      onError: (error) => {
        console.log("error: ", error);
        toast.error(
          "There was an error starting your session. Try refreshing the page."
        );
      },
      onSuccess: (result) => {
        console.log("token fetched successfully: ", result);
      },
    });
    
    const stop = async () => {
      room.disconnect()
      resetTimer()
      /* @ts-ignore */
      microphoneTrack?.track?.unmute();
    }

  // play prompt audio helper
  const handleProcter = async (type: "start" | "2_mins_left") => {
    if (!room || room.state !== "connected") return;

    const src =
      type === "start"
        ? "/audio/plab_2_voice_enter_station.mp3"
        : "/audio/plab2_voice_time_remaining.mp3";

    try {
      /* @ts-ignore */
      microphoneTrack?.track?.mute();
      const audio = new Audio(src);
      await audio.play();
      /* @ts-ignore */
      microphoneTrack?.track?.unmute();
    } catch (err) {
      console.error("Failed to play audio:", err);
    }
  };
    
     const handleToggleMute = () => {
    if (microphoneTrack) {
      if (isMuted) {
        /* @ts-ignore */
        microphoneTrack.track.unmute();
      } else {
        /* @ts-ignore */
        microphoneTrack.track.mute();
      }
    }
     };
  
  


  useEffect(() => {
    if (displayTime === "02m 00s") {
      handleProcter("2_mins_left")
    }
      
    if (displayTime === "07m 59s") {
      handleProcter("start");
    }
  }, [displayTime, room.state])


  const start = useCallback(async () => {
      setIsLoadingRoomAndAgent(true);
      /* @ts-ignore */
      const { serverUrl, participantToken } = await mutateAsync({...sessionData, email: user?.email, location: path});
      await room.connect(serverUrl, participantToken);
      await room.localParticipant.setMicrophoneEnabled(true);
      setIsLoadingRoomAndAgent(false);
    }, [mutateAsync, room, sessionData])

      /* @ts-ignore */
    useEffect(() => {
        room.on(RoomEvent.MediaDevicesError, onDeviceFailure);
        return () => room.off(RoomEvent.MediaDevicesError, onDeviceFailure)
    }, [room])

  return {
    agentState,
    audioTrack,
    microphoneTrack,
    localParticipant,
    trackReferences,
    devices,
    activeDeviceId,
    setActiveMediaDevice,
    combinedTranscriptions,
    micPermissionState,
    requestAccess,
    displayTime,
    timeSpent,
    expired,
    start,
    stop,
    pauseTimer,
    resumeTimer,
    resetTimer,
    connectionState: room.state,
    handleToggleMute,
    isLoadingRoomAndAgent,
    showMicOptions,
    setShowMicOptions,
    startTimer,
    resetTranscriptions
  };
}
