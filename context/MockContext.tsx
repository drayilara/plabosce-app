"use client";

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

const MockContext = createContext(null);

const {stationTimeInMin, totalStations, instructionTimeInSecs} = mockVariables;


export function MockProvider({ children }) {
    /* core */
    const [currentStation, setCurrentStation] = useState(1);
    const [session, setSession] = useState<any>(null);
    const [map, setMap] = useState<any>(null);
    const [assessmentData, setAssessmentData] = useState<any>([]);
    const [hasClickedToStart, setHasClickedToStart] = useState(false);

    /* views */
    const [view, setView] = useState<'station' | 'lab' | 'physical' | "confirmation-modal" | "image">("station");
    const [activeTab, setActiveTab] = useState<'instructions' | 'patient' | 'findings'>('instructions');
    const [loadingNextStation, setLoadingNextStation] = useState(false);
    const [loadingResults, setLoadingResults] = useState(false);

    /* instruction timer */
    const {
      timeLeft: timeLeftForInstruction,
      isInstructionComplete: isInstructionTimeComplete,
      resetInstructionTimer,
      startInstructionTimer,
      stopInstructionTimer,
      isInstructionRunning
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
      if(window && !isFocused && !isVisible) {
        window.location.href = '/mocks';
      }
    }, [isFocused, isVisible]);

    const isMuted = microphoneTrack?.isMuted ?? false;

    useEffect(() => {
    if (!user) return;
    const paymentGuard = async () => {
      const sub = await getSubscription(user.id);
      if(sub?.status != "paid"){
          router.push("/paywall");
      }
    }
    paymentGuard();
  }, [user]);

    useEffect(() => {
      const getMockResults = async () => {
        await stop();
        setLoadingResults(true);
        await getAssessment(assessmentData);
        router.push(`/mocks/result/${mock}`);
      };

        if(currentStation > totalStations) {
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

            const stationMap = await getStationMap(
              stationObject.station,
              user.id
            );
            const stationSession = await getStationById(stationObject.station);

            setMap(stationMap);
            setSession({...stationSession, module: stationObject.module});

            if(currentStation > 1) {
              startInstructionTimer();
            }

          } catch (err) {
            console.error("Failed to load station data:", err);
            toast.error("Failed to load station data");
          } finally {
            setLoadingNextStation(false);
          }
        };

        if(currentStation <= totalStations) {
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
        if(window) {
          window.location.href = '/mocks';
        }
      };

      const handleResumeMock = () => {
        setView("station");
        /* @ts-ignore */
        microphoneTrack.track.unmute();
      };

      const handleStartFirstStation = async () => {
        try {
          console.log("called: ")
          startInstructionTimer();
          setHasClickedToStart(true);
        } catch (err) {
          toast.error("Failed to start station");
          console.error(err);
        }
      };

    return (
      <MockContext.Provider
        value={{
          // station flow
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

          // instruction timer
          timeLeftForInstruction,
          isInstructionTimeComplete,
          resetInstructionTimer,

          // station timer & LiveKit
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
          isLoadingRoomAndAgent,
          isMuted,
          showMicOptions,
          setShowMicOptions,
          trackReferences,
          localParticipant,
          devices,
          activeDeviceId,
          setActiveMediaDevice,
          isInstructionRunning,

          // handlers
          handleImageFindings,
          handlePhysicalFindings,
          handleLabFindings,
          closeModal,
          handleAskIfStopMock,
          handleStopMock,
          handleResumeMock,
          handleStartFirstStation,
          totalStations,
          hasClickedToStart,
        }}
      >
        {children}
      </MockContext.Provider>
    );
}

export function useMockContext() {
  return useContext(MockContext);
}
