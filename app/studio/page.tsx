"use client";
import SessionControls from "@/components/vestige/SessionControls";
import useWebRTCSession from "@/hooks/useWebRTCSession";
import StationsList from "@/components/vestige/Stations";


export default function App() {
  const {
    startSession,
    stopSession,
    conversation,
    averageSessionTimeInSeconds,
    isSessionActive,
  } = useWebRTCSession();

  console.log("conversation", conversation);
  console.log("sessionDurations", averageSessionTimeInSeconds);
  
  return (
    <>
      <StationsList 
      isSessionActive={isSessionActive} 
      startSession={startSession} 
      stopSession={stopSession}
      />
    </>
  );
}
