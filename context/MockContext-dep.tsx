/* "use client"

import { createContext, useContext, useState, useEffect } from "react";
import useWebRTCSession from "@/hooks/useWebRTCSession";
import { useParams, useRouter } from "next/navigation";
import useInstructionCountdownTimer from "@/hooks/useInstructionTimer";
import { mockData } from "@/lib/constants";
import { useAuth } from "@/context/AuthContext";
import { getStationMap, getStationById, getSubscription } from "@/lib/db/prod";
import useCountdownTimer from "@/hooks/useCountdownTimer";
import getAssessment from "@/lib/getAssessment";

import "@livekit/components-styles";
import LivekitPoweredStation from "@/components/stations/LivekitPoweredStation";
import ImageModal from "@/components/stations/ImageModal";
import EndSessionConfirmationModal from "@/components/stations/EndSessionConfirmationModal";
import LabModal from "@/components/stations/LabModal";
import { FREE_STATION_COUNT, StationInformation, defaultSessionObj, onDeviceFailure } from "@/lib/constants";
import FullPageLoading from "@/components/shared/FullPageLoading";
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

const MockContext = createContext(null);
const instructionTimeInSecs = 90;
const stationTimeInMin = 8;
const totalStations = 16;

export function MockProvider({ children }) {
  const [view, setview] = useState("station");
  const [showFindings, setShowFindings] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [map, setMap] = useState(null);
  const [isNextStation, setIsNextStation] = useState(false);
  const [currentStation, setCurrentStation] = useState(1);
  const [hasStarted, setHasStarted] = useState(false);
  const [firstStationInfo, setFirstStationInfo] = useState(null);
  const [isInStructionTimerOn, setIsInstructionTimerOn] = useState(false);
  const [subsequentStationInfo, setSubsequentStationInfo] = useState(null);
  const [assessmentData, setAssessmentData] = useState([]);
  const [canAccessMock, setCanAccessMock] = useState(true);
  const [isMockInProgress, setIsMockInProgress] = useState(false);
  const router = useRouter();
  const { mock } = useParams();
  const { user } = useAuth();

  const [activeTab, setActiveTab] = useState("instructions");
  const { micPermissionState, requestAccess } = useMicAccess();
  const { state: agentState, audioTrack } = useVoiceAssistant();
  const combinedTranscriptions = useCombinedTranscriptions();
  const [showMicOptions, setShowMicOptions] = useState(false);
  const [inConversation, setInConversation] = useState(false);
  const [isLoadingNextStation, setIsLoadingNextStation] = useState(false);
  const [isLoadingMockResult, setIsLoadingMockResult] = useState(false);
  const room = useRoomContext();

  const { microphoneTrack, localParticipant } = useLocalParticipant();
  const trackReferences = useTracks([Track.Source.Microphone]);
  const { devices, activeDeviceId, setActiveMediaDevice } = useMediaDeviceSelect({ kind: "audioinput" });

  const { minutes, seconds, resetTimer, pauseTimer, resumeTimer, timeSpent, expired, isTimeExpended } = useCountdownTimer(
    map?.time,
    inConversation
  );

  const displayTime = `${String(minutes).padStart(2, "0")}m ${String(seconds).padStart(2, "0")}s`;
  const isMuted = microphoneTrack?.isMuted ?? false;

  useEffect(() => {
    if (!user) return;
    const paymentGuard = async () => {
      const sub = await getSubscription(user.id);
      setCanAccessMock(sub?.status === "paid");
    }
    paymentGuard();
  }, [user]);

  const { stationState, startSession, stopSession, requestMicrophoneAccess, handlePushToTalk } = useWebRTCSession();

  const onTimeExpire = () => {
    const currentMock = mockData.find((m) => m.id === mock);
    const stationObject = currentMock?.stations.find((station) => station.position === currentStation);
    setAssessmentData((prev) => [
      ...prev,
      {
        station: stationObject?.station,
        module: stationObject?.module,
        time: stationTimeInMin,
        conversation: transformTranscript(combinedTranscriptions),
        user: user?.id,
        timeSpent: timeSpent,
        mock,
      },
    ]);
    stopSession();
    setIsNextStation(true);
    resetTimer();
    resetInstructionTimer();
    setShowFindings(false);
  }

  const {
    timeLeft: instructionTimeLeft,
    startInstructionTimer,
    stopInstructionTimer,
    resetInstructionTimer,
    isInstructionComplete,
    isInstructionRunning,
  } = useInstructionCountdownTimer(instructionTimeInSecs, isInStructionTimerOn);

  useEffect(() => {
    if (isNextStation) {
      setCurrentStation((prev) => prev + 1);
      setIsNextStation(false);
    }
  }, [isNextStation]);

  useEffect(() => {
    if (expired) {
      onTimeExpire();
    }
  }, [expired]);

  useEffect(() => {
    if (!user || !mock) return;
    const fetchStationData = async () => {
      try {
        if (currentStation > totalStations) {
          setview("loadingMockResult");
          await getAssessment(assessmentData);
          stopSession();
          setIsLoading(false);
          router.push(`/mocks/result/${mock}`);
        }
        const currentMock = mockData.find((m) => m.id === mock);
        if (!currentMock) {
          setIsLoading(false);
          return;
        }
        const stationObject = currentMock.stations.find((station) => station.position === currentStation);
        if (!stationObject) {
          setIsLoading(false);
          return;
        }
        const stationData = await getStationMap(stationObject.station, user.id);
        const stationInfo = await getStationById(stationObject.station);
        setMap(stationData);
        if (!hasStarted && currentStation === 1) {
          setFirstStationInfo(stationInfo);
        } else {
          setSubsequentStationInfo(stationInfo);
          setIsInstructionTimerOn(true);
        }
        setIsLoading(false);
      } catch (error) {
        console.error(error);
        setIsLoading(false);
      }
    };
    fetchStationData();
  }, [user, mock, currentStation, hasStarted]);

  useEffect(() => {
    if (firstStationInfo && currentStation === 1 && !hasStarted && isInstructionComplete) {
      handleAutoStart();
    }
  }, [firstStationInfo, currentStation, hasStarted, isInstructionComplete]);

  useEffect(() => {
    if (subsequentStationInfo && currentStation > 1 && isInstructionComplete) {
      startSession(subsequentStationInfo);
      setSubsequentStationInfo(null);
      setIsInstructionTimerOn(false);
    }
  }, [subsequentStationInfo, currentStation, isInstructionComplete]);

  const handleStartFirstStation = () => {
    setIsInstructionTimerOn(true);
  };

  const handleAutoStart = () => {
    setIsMockInProgress(true);
    if (firstStationInfo) {
      startSession(firstStationInfo);
      setHasStarted(true);
      setFirstStationInfo(null);
    }
  };

  const handleAskIfStopMock = () => {
    setview("confirmation-modal");
    pauseTimer();
  };

  const handleStopMock = () => {
    stopSession();
    router.push("/mocks");
  };

  const handleResumeMock = () => {
    setview("station");
    resumeTimer();
  };

  const toggleFindings = () => setShowFindings((prev) => !prev);
  const handleImageFindings = () => setview("image");
  const handlePhysicalFindings = () => setview("physical");
  const handleLabFindings = () => setview("lab");
  const closeModal = () => setview("station");

  return (
    <MockContext.Provider
      value={{
        view,
        setview,
        showFindings,
        setShowFindings,
        isLoading,
        isMockInProgress,
        setIsLoading,
        map,
        setMap,
        isNextStation,
        setIsNextStation,
        currentStation,
        setCurrentStation,
        hasStarted,
        setHasStarted,
        firstStationInfo,
        setFirstStationInfo,
        isInStructionTimerOn,
        setIsInstructionTimerOn,
        subsequentStationInfo,
        setSubsequentStationInfo,
        stationState,
        startSession,
        stopSession,
        micPermissionState,
        requestMicrophoneAccess,
        timeLeft: displayTime,
        instructionTimeLeft,
        isTimeExpended,
        resumeTimer,
        pauseTimer,
        resetTimer,
        startInstructionTimer,
        stopInstructionTimer,
        resetInstructionTimer,
        isInstructionComplete,
        isInstructionRunning,
        handleStartFirstStation,
        handleAutoStart,
        handleAskIfStopMock,
        handleStopMock,
        handleResumeMock,
        toggleFindings,
        handleImageFindings,
        handlePhysicalFindings,
        handleLabFindings,
        closeModal,
        handlePushToTalk,
        inConversation,
        canAccessMock,
        agentState,
        activeTab,
        setActiveTab,
        audioTrack,
        showMicOptions,
        setShowMicOptions,
        trackReferences,
        localParticipant,
        isMuted,
        devices,
        activeDeviceId,
        setActiveMediaDevice
      }}
    >
      {children}
    </MockContext.Provider>
  );
}

export function useMockContext() {
  return useContext(MockContext);
}
 */