"use client";

import PreviousIcon from "@/components/icons/PreviousIcon";
import _ from "lodash";
import { AnimatePresence, motion } from "framer-motion";
import TimerBadge from "@/components/stations/TimerBadge";
import MicDeviceDropdown from "@/components/stations/MicOptions";
import MainStationUI from "@/components/stations/MainStationUI";
import LivekitStationControls from "@/components/stations/LivekitStationControls";

export default function Station({
  displayTime,
  handleNavigateBack,
  openConfirmationModal,

  activeTab,
  setActiveTab,

  showMicOptions,
  setShowMicOptions,

  agentState,
  audioTrack,

  onConnectButtonClicked,
  inConversation,
  isLoading,
  isMuted,
  handleToggleMute,

  devices,
  activeDeviceId,
  setActiveMediaDevice,
  localParticipant,
  trackReferences,

  randomlyGenerated,

  data: {
    name,
    moduleName,
    whereYouAre,
    whoThePatientIs,
    additionalInfo,
    specialNote,
    whatYouMustDo,
    imageUrl,
    labs,
    exams,
  },

  handleLabFindings,
  handlePhysicalFindings,
  handleImageFindings,
}: {
  displayTime: string;
  handleNavigateBack: () => void;
  openConfirmationModal: () => void;

  activeTab: string;
  setActiveTab: any;

  showMicOptions: boolean;
  setShowMicOptions: (v: boolean) => void;

  agentState: any;
  audioTrack: any;

  onConnectButtonClicked: () => void;
  inConversation: boolean;
  isLoading: boolean;
  isMuted: boolean;
  handleToggleMute: () => void;

  devices: { deviceId: string; label?: string }[];
  activeDeviceId: string;
  setActiveMediaDevice: (id: string) => void;
  localParticipant: any;
  trackReferences: any;

  randomlyGenerated: boolean;

  data: {
    name: string;
    moduleName: string;
    whereYouAre: string;
    whoThePatientIs: string;
    additionalInfo: string;
    specialNote: string;
    whatYouMustDo: string;
    imageUrl?: string;
    labs: any[];
    exams: any[];
  };

  handleLabFindings: () => void;
  handlePhysicalFindings: () => void;
  handleImageFindings: () => void;
}) {
  return (
    <div className="bg-[url('/assets/Medical-Items-background.svg')] bg-[#E5E5E5] min-h-screen flex flex-col items-center w-full">
      {/* Top Navigation */}
      <div className="bg-white w-full">
        <nav className="w-full max-w-[700px] mx-auto max-lg:px-6 pb-3 pt-[22px] flex justify-between items-center">
          <div
            onClick={handleNavigateBack}
            className="cursor-pointer w-6 h-6 flex items-center justify-center"
          >
            <PreviousIcon />
          </div>
          <div className="flex flex-col items-center">
            <h3 className="text-center text-[#0c0d00] text-lg font-bold">
              {randomlyGenerated ? "Random station" : _.truncate(name, { length: 30, omission: "..." })}
            </h3>
            <span className="text-center text-[#767676] text-xs font-medium leading-none">
              {!randomlyGenerated && _.capitalize(moduleName)}
            </span>
          </div>
          <div className="w-6 h-6" />
        </nav>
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
        <LivekitStationControls
          inConversation={inConversation}
          isLoading={isLoading}
          isMuted={isMuted}
          showMicOptions={showMicOptions}
          trackReferences={trackReferences}
          localParticipant={localParticipant}
          onConnectButtonClicked={onConnectButtonClicked}
          handleToggleMute={handleToggleMute}
          setShowMicOptions={setShowMicOptions}
          openConfirmationModal={openConfirmationModal}
        />

        <AnimatePresence>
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
