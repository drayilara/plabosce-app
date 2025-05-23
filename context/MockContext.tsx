"use client";

import { createContext, useContext, useState, useEffect } from "react";
import useWebRTCSession from "@/hooks/useWebRTCSession";
import { useParams, useRouter } from "next/navigation";
import useInstructionCountdownTimer from "@/hooks/useInstructionTimer";
import { mockData } from "@/lib/constants";
import { useAuth } from "@/context/AuthContext";
import { getStationMap, getStationById, getSubscription } from "@/lib/db/prod";
import useCountdownTimer from "@/hooks/useCountdownTimer";
import getAssessment from "@/lib/getAssessment";
import useLiveKitStation from "@/hooks/useLiveKitStation";
import { toast } from "react-hot-toast";

const MockContext = createContext(null);
const instructionTimeInSecs = 90;
const stationTimeInMin = 8;
const totalStations = 16;



export function MockProvider({ children }) {
    /* core */
    const [currentStation, setCurrentStation] = useState(1);
    const [session, setSession] = useState<any>(null);
    const [map, setMap] = useState<any>(null);

    /* views */
    const [view, setView] = useState<'station' | 'labs' | 'physical' | "open-confirmation">("station");
    const [activeTab, setActiveTab] = useState<'instructions' | 'patient' | 'findings'>('instructions');
    const [loadingNextStation, setLoadingNextStation] = useState(false);
    const [loadingResults, setLoadingResults] = useState(false);

    /* Events */

    /* instruction timer */
    const {
      timeLeft: timeLeftForInstruction,
      isInstructionComplete: isInstructionTimeComplete,
      resetInstructionTimer,
    } = useInstructionCountdownTimer(instructionTimeInSecs, map || session);
    

    /* livekit and station time */
    const { start, stop, displayTime, connectionState, expired: stationTimeComplete } = useLiveKitStation(
      stationTimeInMin,
      session
    );

    /* dependencies */
     const router = useRouter();
     const { mock } = useParams();
     const { user } = useAuth();


    useEffect(() => {
      const getMockResults = async () => {
        setLoadingResults(true);
        /* get results and push */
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
            setSession(stationSession);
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
            /* critical for moving to the next station */
          setCurrentStation((prev) => prev + 1);
        } catch (err) {
          toast.error("Failed to stop station");
          console.error(err);
        }
      })();
    }, [stationTimeComplete, stop, resetInstructionTimer]);

    



  

  return (
    <MockContext.Provider
      value={{}}
    >
      {children}
    </MockContext.Provider>
  );
}

export function useMockContext() {
  return useContext(MockContext);
}
