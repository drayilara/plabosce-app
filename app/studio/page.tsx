"use client";

import React, { useState } from "react";
import useWebRTCSession from "@/hooks/useWebRTCSession";
import StationsList from "@/components/dev/Stations";
import Assessment from "@/components/dev/Assessment";
import getAssessment from "@/lib/getAssessment";
import getDeduplicatedConversation from "@/lib/getDeduplicatedConversation";

export default function Studio() {
  const { startSession, stopSession, isSessionActive, conversation } = useWebRTCSession();
  const [assessment, setAssessment] = useState(null)
    const [activeStation, setActiveStation] = useState(null);

  const [view, setView] = useState<"stations" | "assessment" | "loading">(
    "stations"
  );

 
  const handleStopStation = async () => {
    try {
      stopSession();
      setView("loading");

      const dedupConvo = getDeduplicatedConversation(conversation);
      const ass = await getAssessment(activeStation.id, dedupConvo);
      setAssessment(ass);

      setView("assessment");
      
    } catch (error) {
      console.log("Error ", error);
      alert("something went wrong");
      setView("stations")
    }
  };

  const handleStartStation = (station: any) => {
    startSession(station);
  };

  const handleBackToStations = () => {
    setView("stations");
  };

  if (view === "loading") {
    return (
      <div className="w-full h-screen flex items-center justify-center">
        <p className="text-gray-600 text-lg">Loading Assessment...</p>
      </div>
    );
  }

  if (view === "assessment") {
    return <Assessment onBack={handleBackToStations} assessment={assessment} />;
  }

  return (
    <StationsList
      activeStation={activeStation}
      setActiveStation={ setActiveStation}
      isSessionActive={isSessionActive}
      startSession={handleStartStation}
      stopSession={handleStopStation}
    />
  );
}
