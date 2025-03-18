"use client";
import { useEffect, useState } from "react";
import { AnimatePresence } from "framer-motion";
import EndMockConfirmationModal from "@/components/mock/EndMockConfirmationModal";
import MockStation from "@/components/mock/MockStation";
import ImageModal from "@/components/stations/ImageModal";
import LabModal from "@/components/stations/LabModal";
import useWebRTCSession from "@/hooks/useWebRTCSession";
import FullPageLoading from "@/components/shared/FullPageLoading";
import { useParams, useRouter } from "next/navigation";

const totalStations = 16;

const Page = () => {
  const [mockDisplay, setMockDisplay] = useState("station");
  const [showFindings, setShowFindings] = useState(false);
  const [currentStation, setCurrentStation] = useState(1); // Start at Station 1
  const [timeLeft, setTimeLeft] = useState(7); // 7-second countdown
  const [isLoading, setIsLoading] = useState(false);
  const [isNextStation, setIsNextStation] = useState(false);
  const router = useRouter();
  const params = useParams();
  const mockId = params?.mock;

  const {
    stationState,
    setStationState,
    isSessionActive,
    startSession,
    stopSession,
    micPermissionState,
    requestMicrophoneAccess,
    micError,
  } = useWebRTCSession();

  useEffect(() => {
    if (mockDisplay !== "station") return; // Pause timer if a modal is open, to be removed if necessar

    if (timeLeft === 0) {
      if (currentStation < totalStations) {
        setIsLoading(true); // Show loading state
        setTimeout(() => {
          setCurrentStation((prev) => prev + 1);
          setTimeLeft(7); // Reset timer
          if (currentStation === 1) {
            setIsNextStation(true); //for the sliding in animation to happen after the 1st station
          }
          setIsLoading(false); // Hide loading state
        }, 2000); // 2-second loading delay
      } else {
        const mockId = 1; //dummyId
        router.push(`/mocks/${mockId}/${mockId}`);
      }
    }

    const timer = setTimeout(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    return () => clearTimeout(timer); // Cleanup the timer
  }, [timeLeft, currentStation, mockDisplay]);

  // Functions for modals
  const openFindings = () => setShowFindings((prev) => !prev);
  const handleImageFindings = () => setMockDisplay("image");
  const handlePhysicalFindings = () => setMockDisplay("physical");
  const handleLabFindings = () => setMockDisplay("lab");
  const closeModal = () => setMockDisplay("station");

  // Dummy Data
  const data = {
    name: `Station ${currentStation}: Emergency Room Consultation`,
    moduleName: "Trauma Assessment",
    whereYouAre:
      "You are in the emergency department of a busy urban hospital.",
    whoThePatientIs:
      "A 45-year-old male patient was brought in after a motor vehicle accident.",
    additionalInfo:
      "The patient is conscious but complaining of severe chest pain and difficulty breathing.",
    specialNote: "The patient has a history of hypertension and diabetes.",
    whatYouMustDo:
      "Perform a primary trauma survey, assess airway, breathing, and circulation. Order necessary imaging and labs.",
    imageUrl: "/assets/patient.jpg",
    labs: [{ name: "Complete Blood Count (CBC)", result: "Pending" }],
    exams: [
      { name: "Chest X-ray", result: "Possible rib fractures, pending review" },
    ],
  };

  return (
    <div className="bg-[#E5E5E5]">
      {/* Mock Station */}
      {mockDisplay === "station" &&
        (isLoading ? (
          <FullPageLoading text="We are getting some information..." />
        ) : (
          <AnimatePresence>
            <MockStation
              displayTime={timeLeft} // Show countdown timer in the UI
              state={stationState}
              requestMicrophoneAccess={undefined}
              micPermissionState={undefined}
              data={data}
              showFindings={showFindings}
              openFindings={openFindings}
              handleImageFindings={handleImageFindings}
              handleLabFindings={handleLabFindings}
              handlePhysicalFindings={handlePhysicalFindings}
              handleStart={startSession}
              handleVoice={undefined}
              handleStop={stopSession}
              currentStation={currentStation}
              totalStations={totalStations}
              isLoading={isLoading}
              isNextStation={isNextStation}
            />
          </AnimatePresence>
        ))}

      {/* Image Modal */}
      <AnimatePresence>
        {mockDisplay === "image" && (
          <ImageModal
            image="/assets/test2.webp"
            handleCancel={closeModal}
            stationDisplay={mockDisplay}
          />
        )}
      </AnimatePresence>

      {/* Lab/Physical Modal */}
      <AnimatePresence>
        {(mockDisplay === "physical" || mockDisplay === "lab") && (
          <LabModal
            stationDisplay={mockDisplay}
            handleCloseModal={closeModal}
          />
        )}
      </AnimatePresence>

      {/* End Mock Session */}
      <AnimatePresence>
        {mockDisplay === "end-mock" && (
          <EndMockConfirmationModal
            handleEndSession={stopSession}
            handleNavigateBack={() => setMockDisplay("station")}
            mockDisplay={mockDisplay}
          />
        )}
      </AnimatePresence>
    </div>
  );
};

export default Page;
