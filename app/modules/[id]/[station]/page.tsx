"use client";

import Station from "@/components/stations/Station";
import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { getStationMap, checkIfUserHasSubscription, getSubscription, getStationById, getUserCompletedSessions } from "@/lib/db/prod";
import useWebRTCSession from "@/hooks/useWebRTCSession";
import useCountdownTimer from "@/hooks/useCountdownTimer";
import { AnimatePresence } from "framer-motion";
import ImageModal from "@/components/stations/ImageModal";
import EndSessionConfirmationModal from "@/components/stations/EndSessionConfirmationModal";
import LabModal from "@/components/stations/LabModal";
import useMicrophone from "@/hooks/useMic";
import getAssessment from "@/lib/getAssessment";
import getDeduplicatedConversation from  "@/lib/getDeduplicatedConversation"
import {FREE_STATION_COUNT} from "@/lib/constants"
import FullPageLoading from "@/components/shared/FullPageLoading"
import { toast } from "react-hot-toast";


const Page = () => {
  const [showFindings, setShowFindings] = useState(false);
  const [map, setMap] = useState(null);
  const [sessionInfoForStation, setSessionInfoForStation] = useState(null);
  const { muteMic, unmuteMic, isMuted } = useMicrophone();
  const [loadingResult, setLoadingResult] = useState(false);
  const [view, setView] = useState("station");

  const {
    stationState,
    setStationState,
    conversation,
    isSessionActive,
    startSession,
    stopSession,
    micPermissionState,
    requestMicrophoneAccess,
    micError,
    handlePushToTalk,
  } = useWebRTCSession();

  const router = useRouter();
  const { user, session } = useAuth();
  const params = useParams();
  const { id: module, station } = params;

  const handleStop = async () => {
  if (!isSessionActive) return;

  try {
    stopSession();
    setLoadingResult(true);

    const { id: sessionId } = await getAssessment({
      station,
      module,
      user: user.id,
      time: displayTime,
      timeSpent,
      conversation: getDeduplicatedConversation(conversation),
    });

    router.push(`/results/${sessionId}?isMockStation=false`);
  } catch (err) {
    console.error("Error loading results: ", err);
    toast.error("There was an error loading your result.");
  }
};


  const { minutes, seconds, resetTimer, pauseTimer, resumeTimer, timeSpent, expired } = useCountdownTimer(
    map?.time,
    isSessionActive,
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



  const openFindings = () => {
    setShowFindings((prev) => !prev);
  };

  useEffect(() => {
    if(expired) {
      handleStop();
    }
  }, [expired])


  useEffect(() => {
    if (!user || !module || !station) return;

    const getMap = async () => {
      try{
        const stationData = await getStationMap(station, user.id);
        const stationInfo = await getStationById(station);
        setSessionInfoForStation(stationInfo);
        setMap(stationData);
      }catch(err) {
        console.error("Error fetching station: ", err);
        toast.error("There was an error loading your station.");
      }
    };

    getMap();
  }, [user, module, station]);

  const handleNavigateBack = () => {
    stopSession();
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

  const handlePastAttempts = () => {
    router.push(`/past-attempts/${station}`);
  };

  const handleResumeStation = () => {
    /* TO DO: implement a mute functionality */
    resumeTimer();
    setView("station");
  };

  const handleRestartStation = async () => {
    if (isSessionActive) {
      stopSession();
      resetTimer();
      setView("station");
    }
  };

  useEffect(() => {
  async function guard() {
    if (!user) return;
    const userCompletedSessions = await getUserCompletedSessions(user.id);
    console.log("userCompletedSessions", userCompletedSessions);
    const sub = await getSubscription(user.id)
    console.log("sub", sub);
    if (userCompletedSessions.length > FREE_STATION_COUNT && sub?.status != "paid") {
      router.push("/paywall?guard=exceeded-station-limit");
    }
  }
  guard();
}, [user]);



  if (!map) {
    return <FullPageLoading text="We are loading your station..." />;
  }

  if(loadingResult) {
    return <FullPageLoading text="We are loading your result..."/> 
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
          handlePushToTalk={handlePushToTalk}
          isSessionActive={isSessionActive}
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
            loadingResult={loadingResult}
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
