"use client";

import { AnimatePresence, motion } from "framer-motion";
import TimerBadge from "@/components/stations/TimerBadge";
import MicDeviceDropdown from "@/components/stations/MicOptions";
import MainStationUI from "@/components/stations/MainStationUI";
import LivekitMockControls from "@/components/mock/LivekitMockControl";
import _ from "lodash";
import MockProgressBar from "@/components/mock/StationProgressBar";

export default function LivekitPoweredMockStation({
  displayTime,
  activeTab,
  map,
  agentState,
  connectionState,
  setActiveTab,
  audioTrack,
  handleImageFindings,
  handlePhysicalFindings,
  handleLabFindings,
  inConversation,
  isLoading,
  isMuted,
  showMicOptions,
  setShowMicOptions,
  trackReferences,
  localParticipant,
  handleToggleMute,
  handleAskIfStopMock,
  devices,
  activeDeviceId,
  setActiveMediaDevice,
  handleStartFirstStation,
  currentStation,
  isInstructionRunning,
  totalStations,
}: any
) {

  console.log("agentState: ", agentState);
  console.log("audioTrack: ", audioTrack);

    const {
        whereYouAre,
        whoThePatientIs,
        additionalInfo,
        specialNote,
        whatYouMustDo,
        imageUrl,
        labs,
        exams,
    } = map;

  
  return (
    <div className="bg-[url('/assets/Medical-Items-background.svg')] bg-[#E5E5E5] min-h-screen flex flex-col items-center w-full">
      {/* Top Navigation */}
      <div className="bg-white w-full ">
        <div className="w-full max-w-[700px] mx-auto flex justify-center  lg:px-0 p-6">
          <MockProgressBar
            currentStation={currentStation}
            totalStations={totalStations}
          />
        </div>
      </div>

      {/* Timer */}
      <div className="w-full flex justify-center mt-4 relative z-10">
        <TimerBadge time={displayTime} />
      </div>

      {/* Main UI */}
      <MainStationUI
        agentState={agentState}
        audioTrack={audioTrack}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        whereYouAre={whereYouAre}
        whoThePatientIs={whoThePatientIs}
        additionalInfo={additionalInfo}
        specialNote={specialNote}
        whatYouMustDo={whatYouMustDo}
        imageUrl={imageUrl}
        labs={labs}
        exams={exams}
        handleImageFindings={handleImageFindings}
        handleLabFindings={handleLabFindings}
        handlePhysicalFindings={handlePhysicalFindings}
      />

      {/* Controls */}
      <div className="w-full flex justify-center items-center py-6">
        <LivekitMockControls
          inConversation={inConversation}
          handleStartFirstStation={handleStartFirstStation}
          currentStation={currentStation}
          isLoading={isLoading}
          isMuted={isMuted}
          showMicOptions={showMicOptions}
          trackReferences={trackReferences}
          localParticipant={localParticipant}
          handleToggleMute={handleToggleMute}
          setShowMicOptions={setShowMicOptions}
          openConfirmationModal={handleAskIfStopMock}
          isInstructionRunning={isInstructionRunning}
        />

        <AnimatePresence>
          {/* Example mic options dropdown */}
          {showMicOptions && (
            <motion.div
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 50, opacity: 0 }}
              transition={{ type: "spring", damping: 20, stiffness: 120 }}
              className="absolute bottom-[70px] rounded-lg p-4 text-white max-w-md"
            >
              <MicDeviceDropdown
                devices={devices}
                activeDeviceId={activeDeviceId}
                setActiveMediaDevice={setActiveMediaDevice}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
