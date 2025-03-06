"use client";
import Stations from "@/components/stations/Stations";
import { useRouter } from "next/navigation";
import { useState } from "react";

const page = () => {
  const [showFindings, setShowFindings] = useState(false);
  const [patientSpeaking, setPatientSpeaking] = useState(true);
  const openFindings = () => {
    setShowFindings((prev) => !prev);
  };
  const router = useRouter();
  const handleNavigateBack = () => {
    router.back();
  };

  return (
    <Stations
      handleNavigateBack={handleNavigateBack}
      handleRefresh={() => {}}
      showFindings={showFindings}
      openFindings={openFindings}
      handleImageFindings={() => {}}
      handleLabFindings={() => {}}
      handlePhysicalFindings={() => {}}
      handleRecord={() => {}}
      handleVoice={() => {}}
      handleStop={() => {}}
      patientSpeaking={patientSpeaking}
    />
  );
};

export default page;
