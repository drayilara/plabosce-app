"use client";
import EndSessionConfirmationModal from "@/components/stations/EndSessionConfirmationModal";
import ImageModal from "@/components/stations/ImageModal";
import LabModal from "@/components/stations/LabModal";
import Stations from "@/components/stations/Stations";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { AnimatePresence } from "framer-motion";
const page = () => {
  const [showFindings, setShowFindings] = useState(false);
  const [patientSpeaking, setPatientSpeaking] = useState(true);
  const [stationDisplay, setStationDisplay] = useState("confirmation-modal");
  const openFindings = () => {
    setShowFindings((prev) => !prev);
  };
  const router = useRouter();
  const handleNavigateBack = () => {
    router.back();
  };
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
        <Stations
          handleNavigateBack={handleNavigateBack}
          handleRefresh={() => {}}
          showFindings={showFindings}
          openFindings={openFindings}
          handleImageFindings={handleImageFindings}
          handleLabFindings={handleLabFindings}
          handlePhysicalFindings={handlePhysicalFindings}
          handleRecord={() => {}}
          handleVoice={() => {}}
          handleStop={() => {}}
          patientSpeaking={patientSpeaking}
        />
      )}
      <AnimatePresence>
        {stationDisplay === "image" && (
          <ImageModal
            image={"/assets/test2.webp"}
            handleCancel={closeModal}
            stationDisplay={stationDisplay}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {(stationDisplay === "physical" || stationDisplay === "lab") && (
          <LabModal
            stationDisplay={stationDisplay}
            handleCloseModal={closeModal}
          />
        )}
      </AnimatePresence>

      {stationDisplay === "confirmation-modal" && (
        <EndSessionConfirmationModal
          handleEndSession={() => {}}
          handleNavigateBack={closeModal}
        />
      )}
    </>
  );
};

export default page;
