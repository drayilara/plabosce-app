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
import Result from "@/components/stations/results/Result";

const Page = () => {
  const [showFindings, setShowFindings] = useState(false);
  const [map, setMap] = useState(null);
  const [sessionInfoForStation, setSessionInfoForStation] = useState(null);
  const [stationDisplay, setStationDisplay] = useState("station");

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

  console.log({ isSessionActive });

  const onSessionEnd = () => {
    stopSession();
  };

  const { minutes, seconds, resetTimer } = useCountdownTimer(
    map?.time,
    isSessionActive,
    onSessionEnd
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

  //for opening and closing modals on stations page
  const handleImageFindings = () => {
    setStationDisplay("image");
  };

  const handlePhysicalFindings = () => {
    setStationDisplay("physical");
  };

  const handleLabFindings = () => {
    setStationDisplay("lab");
  };
  const closeModal = () => {
    setStationDisplay("station");
  };
  const openConfirmationModal = () => {
    setStationDisplay("confirmation-modal");
  };

  return (
    <>
      {stationDisplay === "station" && (
        <Station
          displayTime={displayTime}
          micPermissionState={micPermissionState}
          requestMicrophoneAccess={requestMicrophoneAccess}
          state={stationState}
          data={map}
          handleNavigateBack={handleNavigateBack}
          handleRefresh={() => {}}
          showFindings={showFindings}
          openFindings={openFindings}
          handleImageFindings={handleImageFindings}
          handleLabFindings={handleLabFindings}
          handlePhysicalFindings={handlePhysicalFindings}
          handleStart={handleStart}
          handleVoice={() => {}}
          handleStop={handleStop}
        />
      )}
      {/*image modal*/}
      <AnimatePresence>
        {stationDisplay === "image" && (
          <ImageModal
            image={"/assets/test2.webp"}
            handleCancel={closeModal}
            stationDisplay={stationDisplay}
          />
        )}
      </AnimatePresence>
      {/*lab modal*/}
      <AnimatePresence>
        {(stationDisplay === "physical" || stationDisplay === "lab") && (
          <LabModal
            stationDisplay={stationDisplay}
            handleCloseModal={closeModal}
          />
        )}
      </AnimatePresence>
      {/*comfimation modal*/}
      {stationDisplay === "confirmation-modal" && (
        <AnimatePresence>
          <EndSessionConfirmationModal
            handleEndSession={() => {}}
            handleNavigateBack={closeModal}
            stationDisplay={stationDisplay}
          />
        </AnimatePresence>
      )}
      {/*result modal soon to be added*/}
    </>
  );
};

export default Page;
