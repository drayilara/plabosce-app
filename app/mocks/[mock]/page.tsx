"use client";

import { AnimatePresence } from "framer-motion";
import EndMockConfirmationModal from "@/components/mock/EndMockConfirmationModal";
import ImageModal from "@/components/stations/ImageModal";
import LabModal from "@/components/stations/LabModal";
import FullPageLoading from "@/components/shared/FullPageLoading";
import { useMockContext } from "@/context/MockContext";
import LivekitPoweredMockStation from "@/components/mock/LivekitMockStation";
import {
  RoomAudioRenderer
} from "@livekit/components-react";
import MicrophoneAccessModal from "@/components/stations/MicrophoneAccessModal";
import useMicAccess from "@/hooks/useMicAccess";
import { mockVariables } from "@/lib/constants";

const { stationTimeInMin, totalStations, instructionTimeInSecs } =
  mockVariables;

const Page = () => {

  const {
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
    showMicOptions,
    setShowMicOptions,
    trackReferences,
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
    isLoadingRoomAndAgent,
    isMuted,
    localParticipant,
    handleStartFirstStation,
    hasClickedToStart,
  } = useMockContext();

  console.log("timeLeftForInstruction: ", timeLeftForInstruction);

  const {micPermissionState, requestAccess} = useMicAccess();
  if(loadingNextStation || !map) {
    return <FullPageLoading text="We are loading your next station"/>
  }

  if(loadingResults) {
    return <FullPageLoading text="We are loading your results"/>
  }

  return (
    <div className="bg-[#E5E5E5]">
      {view === "station" && map &&  (
        <LivekitPoweredMockStation
          handleStartFirstStation={handleStartFirstStation}
          currentStation={currentStation}
          isInstructionRunning={isInstructionRunning}
          displayTime={displayTime}
          activeTab={activeTab}
          map={map}
          agentState={agentState}
          connectionState={connectionState}
          setActiveTab={setActiveTab}
          audioTrack={audioTrack}
          handleImageFindings={handleImageFindings}
          handlePhysicalFindings={handlePhysicalFindings}
          handleLabFindings={handleLabFindings}
          inConversation={connectionState === "connected"}
          isLoading={isLoadingRoomAndAgent}
          isMuted={isMuted}
          showMicOptions={showMicOptions}
          setShowMicOptions={setShowMicOptions}
          trackReferences={trackReferences}
          localParticipant={localParticipant}
          handleToggleMute={handleToggleMute}
          handleAskIfStopMock={handleAskIfStopMock}
          devices={devices}
          activeDeviceId={activeDeviceId}
          setActiveMediaDevice={setActiveMediaDevice}
          totalStations={totalStations}
          timeLeftForInstruction={timeLeftForInstruction}
          totalTimeForInstruction={instructionTimeInSecs}
          hasClickedToStart={hasClickedToStart}
        />
      )}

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

      <AnimatePresence>
        {view === "confirmation-modal" && (
          <EndMockConfirmationModal
            handleEndSession={handleStopMock}
            handleNavigateBack={handleResumeMock}
            view={view}
          />
        )}
      </AnimatePresence>
      <RoomAudioRenderer />
      <MicrophoneAccessModal
        micPermissionState={micPermissionState}
        onRequestAccess={requestAccess}
      />
    </div>
  );
};

export default Page;
