"use client"

import { createContext, useContext, useState, useEffect } from "react";
import useWebRTCSession from "@/hooks/useWebRTCSession";
import { useParams, useRouter } from "next/navigation";
import useInstructionCountdownTimer from "@/hooks/useInstructionTimer";
import { mockData } from "@/lib/constants";
import { useAuth } from "@/context/AuthContext";
import { getStationMap, getStationById, getSubscription } from "@/lib/db/prod";
import useCountdownTimer from "@/hooks/useCountdownTimer";
import getAssessment from "@/lib/getAssessment";

const MockContext = createContext(null);
const instructionTimeInSecs = 90;
const stationTimeInMin = 8;
const totalStations = 16;
/* 
TO DO:
- effect bug that resets state on tabbing
- first station fetching twice
*/
export function MockProvider({ children }) {
  // States used in your page
  const [mockDisplay, setMockDisplay] = useState("station");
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

  useEffect(() => {
    if (!user) return;
    const paymentGuard = async () => {
      const sub = await getSubscription(user.id);
      setCanAccessMock(sub?.status === "paid");
    }

    paymentGuard();
  }, [user]);

  const {
    isSessionActive,
    conversation,
    stationState,
    startSession,
    stopSession,
    micPermissionState,
    requestMicrophoneAccess,
    handlePushToTalk
  } = useWebRTCSession();

  const onTimeExpire = () => {
      console.log("isTimeExpended is called..");
      // Append the assessment data for the current station before moving on.
      const currentMock = mockData.find((m) => m.id === mock);

      const stationObject = currentMock?.stations.find(
        (station) => station.position === currentStation
      );

      setAssessmentData((prev) => [
        ...prev,
        {
          station: stationObject?.station,
          module: stationObject?.module,
          time: 8, 
          conversation: conversation,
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
    isTimeExpended,
    resumeTimer,
    pauseTimer,
    timeSpent,
    resetTimer,
    timeLeft,
    expired
  } = useCountdownTimer(stationTimeInMin, isSessionActive);

  const {
    timeLeft: instructionTimeLeft,
    startInstructionTimer,
    stopInstructionTimer,
    resetInstructionTimer,
    isInstructionComplete,
    isInstructionRunning,
  } = useInstructionCountdownTimer(instructionTimeInSecs, isInStructionTimerOn);
  

  // Advance station when triggered
  useEffect(() => {
    if (isNextStation) {
      setCurrentStation((prev) => prev + 1);
      setIsNextStation(false);
    }
  }, [isNextStation]);

  useEffect(() => {
    if(expired) {
      onTimeExpire();
    }
  }, [expired])

  // When the session timer expires, prepare to move to the next station
/*   useEffect(() => {
    if (isTimeExpended) {

      
    }
  }, [isTimeExpended, resetTimer, stopSession, resetInstructionTimer]); */

 useEffect(() => {
    if (!user || !mock) return;
    const fetchStationData = async () => {
      try {
        if (currentStation > totalStations) {
            console.log("sending mock assessment...: ", assessmentData);
            setMockDisplay("loadingMockResult");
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

        const stationObject = currentMock.stations.find(
          (station) => station.position === currentStation
        );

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
        console.error("Failed to fetch station data:", error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchStationData();
 }, [user, mock, currentStation, hasStarted]);
  



  // Auto-start for the first station when instruction timer completes
  useEffect(() => {
    if (
      firstStationInfo &&
      currentStation === 1 &&
      !hasStarted &&
      isInstructionComplete
    ) {
      handleAutoStart();
    }
  }, [firstStationInfo, currentStation, hasStarted, isInstructionComplete]);

  // Auto-start for subsequent stations when instruction timer completes
  useEffect(() => {
    if (subsequentStationInfo && currentStation > 1 && isInstructionComplete) {
      startSession(subsequentStationInfo);
      setSubsequentStationInfo(null);
      setIsInstructionTimerOn(false);
    }
  }, [subsequentStationInfo, currentStation, isInstructionComplete]);

  // Functions that the page uses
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
    setMockDisplay("confirmation-modal");
    pauseTimer();
  };

  const handleStopMock = () => {
    stopSession();
    router.push("/mocks");
  };

  const handleResumeMock = () => {
    setMockDisplay("station");
    resumeTimer();
  };

  const toggleFindings = () => setShowFindings((prev) => !prev);
  const handleImageFindings = () => setMockDisplay("image");
  const handlePhysicalFindings = () => setMockDisplay("physical");
  const handleLabFindings = () => setMockDisplay("lab");
  const closeModal = () => setMockDisplay("station");

  return (
    <MockContext.Provider
      value={{
        // States
        mockDisplay,
        setMockDisplay,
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
        // WebRTC and Timer values
        stationState,
        startSession,
        stopSession,
        micPermissionState,
        requestMicrophoneAccess,
        timeLeft, // countdown timer string (mm:ss)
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
        // Functions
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
        isSessionActive,
        canAccessMock,
      }}
    >
      {children}
    </MockContext.Provider>
  );
}

export function useMockContext() {
  return useContext(MockContext);
}
