"use client";
import Station from "@/components/stations/Station";
import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { getStationMap } from "@/lib/db/prod";  
import useWebRTCSession from "@/hooks/useWebRTCSession";
import { getStationById } from "@/lib/db/prod";
import useCountdownTimer from "@/hooks/useCountdownTimer";


const Page = () => {
  const [showFindings, setShowFindings] = useState(false);
  const [map, setMap] = useState(null);
  const [sessionInfoForStation, setSessionInfoForStation] = useState(null);

  const {
    stationState,
    setStationState,
    isSessionActive,
    startSession,
    stopSession,
    micPermissionState,
    requestMicrophoneAccess,
    micError,
    pauseSession,
    resumeSession,
  } = useWebRTCSession();

  console.log({isSessionActive})

  const onSessionEnd = () => {
      stopSession();
  }

  const {
    minutes,
    seconds,
    resetTimer,
  } = useCountdownTimer(map?.time, isSessionActive, stationState, onSessionEnd);

  const displayTime = `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;

  async function handleStart() {
      if (micPermissionState !== "granted") {
        return;
      }
      if (!isSessionActive) startSession(sessionInfoForStation);
  }

  const handleStop = async () => {
    if(isSessionActive) {
      stopSession();
    }
  };


  const openFindings = () => {
    setShowFindings((prev) => !prev);
  };

  const router = useRouter();
  const { user } = useAuth();
  const params = useParams();
  const { id: module, station } = params;

  useEffect(() => {
    if (!user || !module || !station) return;

    const getMap = async () => {
      const stationData = await getStationMap(station, user.id);
      const stationInfo = await getStationById(station);
      setSessionInfoForStation(stationInfo);
      setMap(stationData);
      console.log(stationData);
    };

    getMap();
  }, [user, module, station]);

  const handleNavigateBack = () => {
    router.back();
  };

  if (!map) {
    return <div>Loading...</div>;
  }

  return (
    <Station
      pauseSession={pauseSession}
      resumeSession={resumeSession}
      displayTime={displayTime}
      micPermissionState={micPermissionState}
      requestMicrophoneAccess={requestMicrophoneAccess}
      state={stationState}
      data={map}
      handleNavigateBack={handleNavigateBack}
      handleRefresh={() => {}}
      showFindings={showFindings}
      openFindings={openFindings}
      handleImageFindings={() => {}}
      handleLabFindings={() => {}}
      handlePhysicalFindings={() => {}}
      handleStart={handleStart}
      handleVoice={() => {}}
      handleStop={handleStop}
    />
  );
};

export default Page;
