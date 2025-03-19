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
import { mockData } from "@/lib/constants";
import useCountdownTimer from "@/hooks/useCountdownTimer";
import { getStationMap, getStationById } from "@/lib/db/prod";
import { useAuth } from "@/context/AuthContext";
import useInstructionCountdownTimer from "@/hooks/useInstructionTimer";

/* TO DO
1. Remove the start button from subsequent stations when the instruction timer is running
2. Add a timer ui for the instruction
3. Add a placeholder ui for the inttruction region when the user has not clicked on the start button for the first station.
*/

const totalStations = 5;
const instructionTimeInSecs = 10;
const stationTimeInMin = 0.4;

const Page = () => {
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
  const router = useRouter();
  const {mock} = useParams();
  const { user } = useAuth();

  const {
    isSessionActive,
    stationState,
    startSession,
    stopSession,
    micPermissionState,
    requestMicrophoneAccess,
  } = useWebRTCSession();

  const {
    isTimeExpended,
    resumeTimer,
    pauseTimer,
    timeSpent,
    resetTimer, 
    timeLeft
  } =
    useCountdownTimer(stationTimeInMin, isSessionActive, undefined);
  
  const {
    timeLeft: instructionTimeLeft,
    startInstructionTimer,
    stopInstructionTimer,
    resetInstructionTimer,
    isInstructionComplete,
    isInstructionRunning,
  } = useInstructionCountdownTimer(instructionTimeInSecs, isInStructionTimerOn);

  console.log({instructionTimeLeft})

  useEffect(() => {
    if (isNextStation) {
      setCurrentStation((prev) => prev + 1);
      setIsNextStation(false);
    }
  }, [isNextStation]);

  useEffect(() => {
    if (isTimeExpended) {
      setIsNextStation(true);
      resetTimer();
      stopSession();
      setMockDisplay("station");
      setShowFindings(false)
      resetInstructionTimer()

    }
  }, [isTimeExpended, resetTimer]);


  useEffect(() => {
    if (!user || !mock) return;

    setIsLoading(true);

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

    const fetchStationData = async () => {
      try {
        const stationData = await getStationMap(stationObject.station, user.id);
        const stationInfo = await getStationById(stationObject.station);

         setMap(stationData);
        if (!hasStarted && currentStation === 1) {
          setFirstStationInfo(stationInfo);
        } else {
          setSubsequentStationInfo(stationInfo);
          setIsInstructionTimerOn(true)
        }
      } catch (error) {
        console.error("Failed to fetch station data:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchStationData();
  }, [user, mock, currentStation]);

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

  useEffect(() => {
    if (
      subsequentStationInfo &&
      currentStation > 1 &&
      isInstructionComplete
    ) {
      startSession(subsequentStationInfo);
      setSubsequentStationInfo(null);
      setIsInstructionTimerOn(false)
    }
  }, [subsequentStationInfo, currentStation, isInstructionComplete]);



  const handleStartFirstStation  = () => {
      setIsInstructionTimerOn(true);
  };

  const handleAutoStart = () => {
    if (firstStationInfo) {
      startSession(firstStationInfo);
      setHasStarted(true);
      setFirstStationInfo(null);
    }
  };



  // Functions for modals
  const openFindings = () => setShowFindings((prev) => !prev);
  const handleImageFindings = () => setMockDisplay("image");
  const handlePhysicalFindings = () => setMockDisplay("physical");
  const handleLabFindings = () => setMockDisplay("lab");
  const closeModal = () => setMockDisplay("station");


  return (
    <div className="bg-[#E5E5E5]">
      {/* Mock Station */}
      {mockDisplay === "station" &&
        (isLoading ? (
          <FullPageLoading text="We are grabbing the next  station..." />
        ) : (
          <AnimatePresence>
            <MockStation
              mock={true}
              canShowInstruction={isInstructionRunning || isInstructionComplete}
              displayTime={timeLeft}
              state={stationState}
              requestMicrophoneAccess={requestMicrophoneAccess}
              micPermissionState={micPermissionState}
              data={map}
              showFindings={showFindings}
              openFindings={openFindings}
              handleImageFindings={handleImageFindings}
              handleLabFindings={handleLabFindings}
              handlePhysicalFindings={handlePhysicalFindings}
              handleStart={handleStartFirstStation}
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
            image={map.imageUrl}
            handleCancel={closeModal}
            view={"image"}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {mockDisplay === "lab" && (
          <LabModal
            values={map.labs}
            view={"lab"}
            handleCloseModal={closeModal}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {mockDisplay === "physical" && (
          <LabModal
            values={map.exams}
            view={"physical"}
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
