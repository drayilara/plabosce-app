"use client";

import {useEffect} from "react";
import { AnimatePresence } from "framer-motion";
import EndMockConfirmationModal from "@/components/mock/EndMockConfirmationModal";
import MockStation from "@/components/mock/MockStation";
import ImageModal from "@/components/stations/ImageModal";
import LabModal from "@/components/stations/LabModal";
import FullPageLoading from "@/components/shared/FullPageLoading";
import { useMockContext } from "@/context/MockContext-dep";
import {useRouter} from "next/navigation";

const totalStations = 16;

const Page = () => {

  const {
    view,
    setview,
    showFindings,
    setShowFindings,
    isLoading,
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
    timeLeft,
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
    isMockInProgress
  } = useMockContext();

  const router = useRouter();

  useEffect(() => {
    if (!canAccessMock) {
      router.push("/paywall?guard=cannot-access-mock");
    }
  }, [canAccessMock]);


  useEffect(() => {
  const onVisibilityChange = () => {
    if (document.hidden) {
      handleStopMock();
    }
  };

  document.addEventListener("visibilitychange", onVisibilityChange);

  return () => {
    document.removeEventListener("visibilitychange", onVisibilityChange);
  };
}, []);


  return (
    <div className="bg-[#E5E5E5]">
      {view === "loadingMockResult" && <FullPageLoading text="Hang tight, we are getting your result.." />}
      {view === "station" &&
        (isLoading ? (
          <FullPageLoading text="We are grabbing the next  station..." />
        ) : (
          <AnimatePresence>
            <MockStation
              mock={true}
              isMockInProgress={isMockInProgress}
              instructionTimeLeft={instructionTimeLeft}
              removeStartButton={currentStation > 1 || isInstructionRunning}
              canShowInstruction={isInstructionRunning || isInstructionComplete}
              displayTime={timeLeft}
              state={stationState}
              requestMicrophoneAccess={requestMicrophoneAccess}
              micPermissionState={micPermissionState}
              data={map}
              showFindings={showFindings}
              openFindings={toggleFindings}
              hideFindingsToggler={!isInstructionComplete}
              handleImageFindings={handleImageFindings}
              handleLabFindings={handleLabFindings}
              handlePhysicalFindings={handlePhysicalFindings}
              handleStart={handleStartFirstStation}
              handleStop={handleAskIfStopMock}
              currentStation={currentStation}
              totalStations={totalStations}
              isLoading={isLoading}
              isNextStation={isNextStation}
              handlePushToTalk={handlePushToTalk}
              isSessionActive={inConversation}
            />
          </AnimatePresence>
        ))}

      {/* Image Modal */}
      <AnimatePresence>
        {view === "image" && (
          <ImageModal
            image={map.imageUrl}
            handleCancel={closeModal}
            view={"image"}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {view === "lab" && (
          <LabModal
            values={map.labs}
            view={"lab"}
            handleCloseModal={closeModal}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {view === "physical" && (
          <LabModal
            values={map.exams}
            view={"physical"}
            handleCloseModal={closeModal}
          />
        )}
      </AnimatePresence>

      {/* End Mock Session */}
      <AnimatePresence>
        {view === "confirmation-modal" && (
          <EndMockConfirmationModal
            handleEndSession={handleStopMock}
            handleNavigateBack={handleResumeMock}
            view={view}
          />
        )}
      </AnimatePresence>
    </div>
  );
};

export default Page;
