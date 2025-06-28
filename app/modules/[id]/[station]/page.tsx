"use client";

import "@livekit/components-styles";
import LivekitPoweredStation from "@/components/stations/LivekitPoweredStation";
import { useRouter } from "next/navigation";
import { useState, useEffect, useCallback } from "react";
import { useParams } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { getStationMap, getSubscription, getStationById, getUserCompletedSessions } from "@/lib/db/prod";
import useCountdownTimer from "@/hooks/useCountdownTimer";
import { AnimatePresence } from "framer-motion";
import ImageModal from "@/components/stations/ImageModal";
import EndSessionConfirmationModal from "@/components/stations/EndSessionConfirmationModal";
import LabModal from "@/components/stations/LabModal";
import getAssessment from "@/lib/getAssessment";
import {FREE_STATION_COUNT,EXTENDED_STATION_LIMIT, StationInformation, defaultSessionObj, onDeviceFailure} from "@/lib/constants"
import FullPageLoading from "@/components/shared/FullPageLoading"
import { useMutation } from "@tanstack/react-query";
import type { ConnectionDetails } from "@/app/api/agent-token/route";
import { toast } from "react-hot-toast";
import { RoomEvent, Track } from "livekit-client";
import {
  RoomAudioRenderer,
  useVoiceAssistant,
  useRoomContext,
  useMediaDeviceSelect,
  useLocalParticipant,
  useTracks
} from "@livekit/components-react";
import MicrophoneAccessModal from "@/components/stations/MicrophoneAccessModal";
import useMicAccess from "@/hooks/useMicAccess";
import useCombinedTranscriptions from "@/hooks/useCombinedTranscriptions";
import transformTranscript from "@/lib/transformTranscript";
import { useSearchParams } from 'next/navigation'
import { writeUserEvent, fetchUserEvent } from "@/lib/db/prod";
import { Suspense } from "react";
import { usePathname } from 'next/navigation';

const STATION_ASSESSMENT_ENDPOINT = "/api/station-assessment"

export default function StationPage() {
  const params = useParams();
  const [activeTab, setActiveTab] = useState<'instructions' | 'patient' | 'findings'>('instructions');
  const { micPermissionState, requestAccess } = useMicAccess();
  const { state: agentState, audioTrack } = useVoiceAssistant();
  const {combinedTranscriptions, resetTranscriptions} = useCombinedTranscriptions();
  const [showMicOptions, setShowMicOptions] = useState(false)
  const [inConversation, setInConversation] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const room = useRoomContext();
  const { user } = useAuth();
  const [view, setView] = useState("station");
  const [session, setSession] = useState<StationInformation>(defaultSessionObj);
  const [map, setMap] = useState<any>(null);
  const [loadingResult, setLoadingResult] = useState(false);
  const router = useRouter();
  const searchParams = useSearchParams()
  const path = usePathname()
 
  const mode = searchParams.get('mode')

  const { id: module, station } = params;

  const { microphoneTrack, localParticipant } = useLocalParticipant();

  const trackReferences = useTracks([Track.Source.Microphone]);

  const { devices, activeDeviceId, setActiveMediaDevice } = useMediaDeviceSelect({
    kind: "audioinput",
  });

  const { minutes, seconds, resetTimer, pauseTimer, resumeTimer, timeSpent, expired, startTimer } = 
  useCountdownTimer(map?.time ?? 0);
  
    useEffect(() => {
      if (map?.time) {
        resetTimer(map.time);
      }
    }, [map?.time]);

  const displayTime = `${String(minutes).padStart(2, "0")}m ${String(seconds).padStart(2, "0")}s`;

  const isMuted = microphoneTrack?.isMuted ?? false;

    const handleImageFindings = () => {
        setView("image");
  };

    const handlePhysicalFindings = () => {
        setView("physical");
    };

    const handleLabFindings = () => {
        setView("lab");
    };

    const closeModal = () => {
        setView("station");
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
    if (!user || !station) return;

    const getMap = async () => {
      try{
        const stationData = await getStationMap(station, user.id);
        const stationInfo = await getStationById(station);
        console.log("stationInfo: ", stationInfo);
        console.log("stationData: ", stationData);
        setSession({...stationInfo, email: user.email, voice: stationData.voice, style: stationData.style, location: path});
        setMap(stationData);
      }catch(err) {
        console.error("Error fetching station: ", err);
        toast.error("There was an error loading your station.");
      }
    };

    getMap();
  }, [user, station]);

  console.log("Session: ", session)
  
  const { mutateAsync } = useMutation({
    mutationFn: (data) =>
      fetch("/api/agent-token", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      }).then(async (res) => {
        if (!res.ok) {
          console.log("error: ", res);
          toast.error("There was an error starting your session. Try refreshing the page.");
        } 
        return res.json();
      }),
    onError: (error) => {
      console.log("error: ", error);
      toast.error("There was an error starting your session. Try refreshing the page.");
    },
    onSuccess: (result) => {
      console.log("token fetched successfully: ", result);
    }
  });

    const handleProcter = async (type: "start" | "2_mins_left") => {
    if (!room || room.state !== "connected" ) return

    const src =
      type === "start"
        ? "/audio/plab_2_voice_enter_station.mp3"
        : "/audio/plab2_voice_time_remaining.mp3"

    try {
      await room.localParticipant.setMicrophoneEnabled(false);
      const audio = new Audio(src)
      await audio.play()
      setTimeout(async () => {
        await room.localParticipant.setMicrophoneEnabled(true);
      }, 2000)
    } catch (err) {
      console.error("Failed to play audio:", err)
    }
  }

    useEffect(() => {
    if (inConversation && displayTime === "02m 00s") {
      handleProcter("2_mins_left")
    }
  }, [inConversation, displayTime])



  const onConnectButtonClicked = useCallback(async () => {
    try {
      
      setIsLoading(true);
      /* @ts-ignore */
      const connectionDetailsData: ConnectionDetails = await mutateAsync(session);

      console.log("connectionDetailsData: ", connectionDetailsData);

      /* @ts-ignore */
       await room.connect(
        connectionDetailsData.serverUrl,
        connectionDetailsData.participantToken
      );
      await room.localParticipant.setMicrophoneEnabled(true); 
      setIsLoading(false);
      await handleProcter("start");
      startTimer();
      await writeUserEvent(user?.id, {last_session_date: new Date().toISOString().split("T")[0]});
    } catch (error) {
      console.error("Connection failed:", error);
      toast.error(error?.message ?? 'Something went wrong while starting your station');
    } finally {
      setIsLoading(false);
    }
  }, [mutateAsync, room, session]);

  useEffect(() => {
    room.on(RoomEvent.MediaDevicesError, onDeviceFailure);

    if (!inConversation && room.state === "connected") {
      setInConversation(true);
    }

    return () => {
      room.off(RoomEvent.MediaDevicesError, onDeviceFailure);
    };
  }, [room, room.state]);

    useEffect(() => {
        async function guard() {
          if (!user) return;
          const userCompletedSessions = await getUserCompletedSessions(user.id);
          console.log("userCompletedSessions", userCompletedSessions);
          const { status } = await getSubscription(user.id);

          if (
            status === "expired" ||
            (status === "trial" && userCompletedSessions.length > FREE_STATION_COUNT) ||
            (status === "extended" && userCompletedSessions.length > EXTENDED_STATION_LIMIT)
          ) {
            const { data, error } = await fetchUserEvent(
              user.id,
              "hit_limit_date,hit_limit_mails_all_sent"
            );
            if (error) {
              console.error("Error fetching user event:", error);
            } else {
              /* @ts-ignore */
              if (!data?.hit_limit_date && !data?.hit_limit_mails_all_sent) {
                const tomorrow = new Date(Date.now() + 24 * 60 * 60 * 1000)
                  .toISOString()
                  .split("T")[0];
                const { error: upsertError } = await writeUserEvent(user.id, {
                  hit_limit_date: tomorrow,
                });
                if (upsertError) {
                  console.error("Error writing hit_limit_date:", upsertError);
                }
              }
              router.push("/paywall");
            }
          }
        }
        guard();
      }, [user]);

  
    useEffect(() => {
      if (expired) {
        (async () => {
          try {
            await handleEndSession();
          } catch (err) {
            toast.error("There was an error ending your session.");
            console.error("Error ending session:", err);
          }
        })();
      }
    }, [expired]);


  const openConfirmationModal = async () => {
    pauseTimer();
    await room.localParticipant.setMicrophoneEnabled(false); 
    pauseTimer();
    setView("confirmation-modal");
  };

  async function handleNavigateBack() {
    await room.disconnect();
    setInConversation(false);
    setShowMicOptions(false);
    router.push("/modules");
  }

  console.log("conversation: ", transformTranscript(combinedTranscriptions))

  const handleEndSession = async () => {
    setLoadingResult(true);
    await room.disconnect();

    const payload = {
      station,
      module,
      user: user.id,
      time: displayTime,
      timeSpent,
      conversation: transformTranscript(combinedTranscriptions),
    }

    const result = await getAssessment(payload, STATION_ASSESSMENT_ENDPOINT);

    if (result.status === "processed") {
      router.push(
        `/results/${result.id}?isMockStation=false&station=${station}`
      )
      return;
    }

    router.push(`/processing-background?type=station&module=${module}&email=${user.email}`);
  }

  const handleResumeStation = async () => {
    resumeTimer();
    await room.localParticipant.setMicrophoneEnabled(true); 
    resumeTimer();
    setView("station");
    setActiveTab("instructions");
  };

  const handleRestartStation = async () => {
    if (inConversation) {
      await room.disconnect();
      resetTranscriptions();
      resetTimer();
      setShowMicOptions(false);
      setInConversation(false);
      setView("station");
    }
  };

  if (!map) {
    return <FullPageLoading text="We are loading your station..." />;
  }

   if(loadingResult) {
    return <FullPageLoading text="We are loading your result, might take a few seconds, plese be patient."/> 
  }

  return (
    <>
    {
        view === "station" && (
            <LivekitPoweredStation
                data={map}
                displayTime={displayTime}
                handleNavigateBack={handleNavigateBack}
                handleImageFindings={handleImageFindings}
                handlePhysicalFindings={handlePhysicalFindings}
                handleLabFindings={handleLabFindings}
                openConfirmationModal={openConfirmationModal}

                activeTab={activeTab}
                setActiveTab={setActiveTab}
                showMicOptions={showMicOptions}
                setShowMicOptions={setShowMicOptions}


                agentState={agentState}
                audioTrack={audioTrack}

                onConnectButtonClicked={onConnectButtonClicked}

                inConversation={inConversation}

                isLoading={isLoading}
                isMuted={isMuted}
                handleToggleMute={handleToggleMute}

                devices={devices}
                activeDeviceId={activeDeviceId}
                setActiveMediaDevice={setActiveMediaDevice}

                localParticipant={localParticipant}
                trackReferences={trackReferences}

                randomlyGenerated={mode === "random-station"}
            />
        )}

     <AnimatePresence>
        {view === "image" && (
          <ImageModal
            image={map.imageUrl}
            handleCancel={closeModal}
            view={view}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {view === "lab" && (
          <LabModal
            values={map.labs}
            view={view}
            handleCloseModal={closeModal}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {view === "physical" && (
          <LabModal
            values={map.exams}
            view={view}
            handleCloseModal={closeModal}
          />
        )}
      </AnimatePresence>
 
      {view === "confirmation-modal" && (
        <AnimatePresence>
          <EndSessionConfirmationModal
            loadingResult={loadingResult}
            handleEndSession={handleEndSession}
            handleResumeStation={handleResumeStation}
            handleRestartStation={handleRestartStation}
            view={view}
          />
        </AnimatePresence>
      )}
     
    <MicrophoneAccessModal micPermissionState={micPermissionState} onRequestAccess={requestAccess}/>
    <RoomAudioRenderer />
    </>
  )
}