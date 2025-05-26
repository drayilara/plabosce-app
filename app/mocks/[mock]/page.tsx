"use client";

import { AnimatePresence } from "framer-motion";
import EndMockConfirmationModal from "@/components/mock/EndMockConfirmationModal";
import ImageModal from "@/components/stations/ImageModal";
import LabModal from "@/components/stations/LabModal";
import FullPageLoading from "@/components/shared/FullPageLoading";
import { useMockContext } from "@/context/MockContext";
import LivekitPoweredMockStation from "@/components/mock/LivekitMockStation";
import {
  RoomAudioRenderer
} from "@livekit/components-react";
import MicrophoneAccessModal from "@/components/stations/MicrophoneAccessModal";
import useMicAccess from "@/hooks/useMicAccess";

/* ===== mock context stuff - migrated, might deprecated context eventually ======== */

import { createContext, useContext, useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import useInstructionCountdownTimer from "@/hooks/useInstructionTimer";
import { mockData, mockVariables } from "@/lib/constants";
import { useAuth } from "@/context/AuthContext";
import { getStationMap, getStationById, getSubscription } from "@/lib/db/prod";
import getAssessment from "@/lib/getAssessment";
import useLiveKitStation from "@/hooks/useLiveKitStation";
import { toast } from "react-hot-toast";
import transformTranscript from "@/lib/transformTranscript";
import usePageActivity from "@/hooks/usePageActivity";


/* ===== mock context stuff ======== */


const { stationTimeInMin, totalStations, instructionTimeInSecs } =
  mockVariables;

const Page = () => {
  /* const {
    currentStation,
    setCurrentStation,
    map,
    session,
    assessmentData,
    view,
    setView,
    activeTab,
    setActiveTab,
    loadingNextStation,
    loadingResults,

    timeLeftForInstruction,
    isInstructionTimeComplete,
    resetInstructionTimer,

    displayTime,
    stationTimeComplete,
    combinedTranscriptions,
    connectionState,
    start,
    stop,
    resetTimer,
    pauseTimer,
    resumeTimer,
    microphoneTrack,
    handleToggleMute,
    agentState,
    audioTrack,
    showMicOptions,
    setShowMicOptions,
    trackReferences,
    devices,
    activeDeviceId,
    setActiveMediaDevice,
    isInstructionRunning,

    handleImageFindings,
    handlePhysicalFindings,
    handleLabFindings,
    closeModal,
    handleAskIfStopMock,
    handleStopMock,
    handleResumeMock,
    isLoadingRoomAndAgent,
    isMuted,
    localParticipant,
    handleStartFirstStation,
    hasClickedToStart,
  } = useMockContext(); */

  /* ====== context logic ======== */

  /* core */
  const [currentStation, setCurrentStation] = useState(1);
  const [session, setSession] = useState<any>(null);
  const [map, setMap] = useState<any>(null);
  const [assessmentData, setAssessmentData] = useState<any>([]);
  const [hasClickedToStart, setHasClickedToStart] = useState(false);

  /* views */
  const [view, setView] = useState<
    "station" | "lab" | "physical" | "confirmation-modal" | "image"
  >("station");
  const [activeTab, setActiveTab] = useState<
    "instructions" | "patient" | "findings"
  >("instructions");
  const [loadingNextStation, setLoadingNextStation] = useState(false);
  const [loadingResults, setLoadingResults] = useState(false);

  /* instruction timer */
  const {
    timeLeft: timeLeftForInstruction,
    isInstructionComplete: isInstructionTimeComplete,
    resetInstructionTimer,
    startInstructionTimer,
    stopInstructionTimer,
    isInstructionRunning,
  } = useInstructionCountdownTimer(instructionTimeInSecs, false);

  const { isVisible, isFocused } = usePageActivity();

  /* livekit and station time */
  const {
    start,
    stop,
    displayTime,
    connectionState,
    expired: stationTimeComplete,
    combinedTranscriptions,
    resetTimer,
    pauseTimer,
    resumeTimer,
    microphoneTrack,
    handleToggleMute,
    agentState,
    audioTrack,
    isLoadingRoomAndAgent,
    showMicOptions,
    setShowMicOptions,
    trackReferences,
    localParticipant,
    devices,
    activeDeviceId,
    setActiveMediaDevice,
    startTimer: startActualStationTimer,
  } = useLiveKitStation(stationTimeInMin, session);

  console.log("agentState: ", agentState);

  /* dependencies */
  const router = useRouter();
  const { mock } = useParams();
  const { user } = useAuth();

  useEffect(() => {
    if (window && !isFocused && !isVisible) {
      window.location.href = "/mocks";
    }
  }, [isFocused, isVisible]);

  const isMuted = microphoneTrack?.isMuted ?? false;

  useEffect(() => {
    if (!user) return;
    const paymentGuard = async () => {
      const sub = await getSubscription(user.id);
      if (sub?.status != "paid") {
        router.push("/paywall");
      }
    };
    paymentGuard();
  }, [user]);

  useEffect(() => {
    const getMockResults = async () => {
      await stop();
      setLoadingResults(true);
      await getAssessment(assessmentData);
      router.push(`/mocks/result/${mock}`);
    };

    if (currentStation > totalStations) {
      getMockResults();
      return;
    }
  }, [currentStation]);

  useEffect(() => {
    if (!isInstructionTimeComplete) return;
    (async () => {
      try {
        await start();
        startActualStationTimer();
      } catch (err) {
        toast.error("Failed to start station");
        console.error(err);
      }
    })();
  }, [isInstructionTimeComplete, start]);

  useEffect(() => {
    if (!user || !mock) return;

    const loadData = async () => {
      try {
        setLoadingNextStation(true);

        const currentMock = mockData.find((m) => m.id === mock);
        if (!currentMock) return;

        const stationObject = currentMock.stations.find(
          (s) => s.position === currentStation
        );
        if (!stationObject) return;

        const stationMap = await getStationMap(stationObject.station, user.id);
        const stationSession = await getStationById(stationObject.station);

        setMap(stationMap);
        setSession({ ...stationSession, module: stationObject.module });

        if (currentStation > 1) {
          startInstructionTimer();
        }
      } catch (err) {
        console.error("Failed to load station data:", err);
        toast.error("Failed to load station data");
      } finally {
        setLoadingNextStation(false);
      }
    };

    if (currentStation <= totalStations) {
      loadData();
    }
  }, [user, mock, currentStation]);

  useEffect(() => {
    if (!stationTimeComplete) return;

    (async () => {
      try {
        await stop();
        resetInstructionTimer();
        resetTimer();
        setAssessmentData((prev) => [
          ...prev,
          {
            station: session?.id,
            module: session?.module,
            time: stationTimeInMin,
            conversation: transformTranscript(combinedTranscriptions),
            user: user?.id,
            timeSpent: stationTimeInMin,
            mock,
          },
        ]);
        /* critical for moving patient on to the next station */
        setCurrentStation((prev) => prev + 1);
      } catch (err) {
        toast.error("Failed to stop station");
        console.error(err);
      }
    })();
  }, [stationTimeComplete, stop, resetInstructionTimer]);

  /* handlers */
  const handleImageFindings = () => setView("image");
  const handlePhysicalFindings = () => setView("physical");
  const handleLabFindings = () => setView("lab");
  const closeModal = () => setView("station");

  const handleAskIfStopMock = () => {
    setView("confirmation-modal");
    /* @ts-ignore */
    microphoneTrack.track.mute();
  };

  const handleStopMock = async () => {
    await stop();
    if (window) {
      window.location.href = "/mocks";
    }
  };

  const handleResumeMock = () => {
    setView("station");
    /* @ts-ignore */
    microphoneTrack.track.unmute();
  };

  const handleStartFirstStation = async () => {
    try {
      console.log("called: ");
      startInstructionTimer();
      setHasClickedToStart(true);
    } catch (err) {
      toast.error("Failed to start station");
      console.error(err);
    }
  };

  /* ======== context login ======== */

  console.log("timeLeftForInstruction: ", timeLeftForInstruction);

  const { micPermissionState, requestAccess } = useMicAccess();

  if (loadingNextStation || !map) {
    return <FullPageLoading text="We are loading your next station" />;
  }

  if (loadingResults) {
    return <FullPageLoading text="We are loading your results" />;
  }

  return (
    <div className="bg-[#E5E5E5]">
      {view === "station" && map && (
        <LivekitPoweredMockStation
          handleStartFirstStation={handleStartFirstStation}
          currentStation={currentStation}
          isInstructionRunning={isInstructionRunning}
          displayTime={displayTime}
          activeTab={activeTab}
          map={map}
          agentState={agentState}
          connectionState={connectionState}
          setActiveTab={setActiveTab}
          audioTrack={audioTrack}
          handleImageFindings={handleImageFindings}
          handlePhysicalFindings={handlePhysicalFindings}
          handleLabFindings={handleLabFindings}
          inConversation={connectionState === "connected"}
          isLoading={isLoadingRoomAndAgent}
          isMuted={isMuted}
          showMicOptions={showMicOptions}
          setShowMicOptions={setShowMicOptions}
          trackReferences={trackReferences}
          localParticipant={localParticipant}
          handleToggleMute={handleToggleMute}
          handleAskIfStopMock={handleAskIfStopMock}
          devices={devices}
          activeDeviceId={activeDeviceId}
          setActiveMediaDevice={setActiveMediaDevice}
          totalStations={totalStations}
          timeLeftForInstruction={timeLeftForInstruction}
          totalTimeForInstruction={instructionTimeInSecs}
          hasClickedToStart={hasClickedToStart}
        />
      )}

      <AnimatePresence>
        {view === "image" && (
          <ImageModal
            image={map.imageUrl}
            handleCancel={closeModal}
            view={"image"}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {view === "lab" && (
          <LabModal
            values={map.labs}
            view={"lab"}
            handleCloseModal={closeModal}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {view === "physical" && (
          <LabModal
            values={map.exams}
            view={"physical"}
            handleCloseModal={closeModal}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {view === "confirmation-modal" && (
          <EndMockConfirmationModal
            handleEndSession={handleStopMock}
            handleNavigateBack={handleResumeMock}
            view={view}
          />
        )}
      </AnimatePresence>
      <RoomAudioRenderer />
      <MicrophoneAccessModal
        micPermissionState={micPermissionState}
        onRequestAccess={requestAccess}
      />
    </div>
  );
};

export default Page;
