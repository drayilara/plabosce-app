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
import { AnimatePresence } from "framer-motion";
import ImageModal from "@/components/stations/ImageModal";
import EndSessionConfirmationModal from "@/components/stations/EndSessionConfirmationModal";
import LabModal from "@/components/stations/LabModal";
import useMicrophone from "@/hooks/useMic";

const Page = () => {
  const [showFindings, setShowFindings] = useState(false);
  const [map, setMap] = useState(null);
  const [sessionInfoForStation, setSessionInfoForStation] = useState(null);
  const {muteMic, unmuteMic, isMuted} = useMicrophone();
  const [view, setView] = useState("station");

  console.log({muteMic, unmuteMic, isMuted})

  const {
    stationState,
    setStationState,
    isSessionActive,
    startSession,
    stopSession,
    micPermissionState,
    requestMicrophoneAccess,
    micError,
  } = useWebRTCSession();

  const router = useRouter();
  const { user, session } = useAuth();
  const params = useParams();
  const { id: module, station } = params;

  console.log({ isSessionActive });

  const onSessionEnd = () => {
    stopSession();
  };

  const { minutes, seconds, resetTimer, pauseTimer, resumeTimer } = useCountdownTimer(
    map?.time,
    isSessionActive,
    onSessionEnd,
  );

  const displayTime = `${String(minutes).padStart(2, "0")}:${String(
    seconds
  ).padStart(2, "0")}`;

  async function handleStart() {
    if (micPermissionState !== "granted") {
      return;
    }
    if (!isSessionActive) startSession(sessionInfoForStation);
  }

  const handleStop = async () => {
    if (isSessionActive) {
      stopSession();
      /* grab time
        pull up assessment
        call assessment api
        show result
      */
    }
  };

  const openFindings = () => {
    setShowFindings((prev) => !prev);
  };

  console.log("session: ", session)

  useEffect(() => {
    console.log({user, module, station})
    if (!user || !module || !station) return;

    const getMap = async () => {
      const stationData = await getStationMap(station, user.id);
      console.log({stationData})
      const stationInfo = await getStationById(station);
      setSessionInfoForStation(stationInfo);
      setMap(stationData);
    };

    getMap();
  }, [user, module, station]);

  const handleNavigateBack = () => {
    router.back();
  };

  //for opening and closing modals on stations page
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
  const openConfirmationModal = () => {
    /* TO DO: implement a mute functionality */
    setView("confirmation-modal");
    pauseTimer();
  };

  const handlePastAttempts = () => {}

  const handleResumeStation = () => {
    /* TO DO: implement a mute functionality */
    resumeTimer();
    setView("station");
  }

  const handleRestartStation = async () => {
      if(isSessionActive) {
          stopSession();
          resetTimer();
          setView("station")
      }
  }


  if (!map) {
    return <div>Loading...</div>;
  }

  return (
    <>
      {view === "station" && (
        <Station
          displayTime={displayTime}
          micPermissionState={micPermissionState}
          requestMicrophoneAccess={requestMicrophoneAccess}
          state={stationState}
          data={map}
          handleNavigateBack={handleNavigateBack}
          handlePastAttempts={handlePastAttempts}
          showFindings={showFindings}
          openFindings={openFindings}
          handleImageFindings={handleImageFindings}
          handleLabFindings={handleLabFindings}
          handlePhysicalFindings={handlePhysicalFindings}
          handleStart={handleStart}
          handleStop={openConfirmationModal}
        />
      )}
      {/*image modal*/}
      <AnimatePresence>
        {view === "image" && (
          <ImageModal
            image={map.imageUrl}
            handleCancel={closeModal}
            view={view}
          />
        )}
      </AnimatePresence>
      {/*lab modal*/}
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
      {/*comfimation modal*/}
      {view === "confirmation-modal" && (
        <AnimatePresence>
          <EndSessionConfirmationModal
            handleEndSession={handleStop}
            handleResumeStation={handleResumeStation}
            handleRestartStation={handleRestartStation}
            view={view}
          />
        </AnimatePresence>
      )}
      {/*result modal soon to be added*/}
    </>
  );
};

export default Page;
