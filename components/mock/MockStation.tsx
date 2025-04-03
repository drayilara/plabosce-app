import _ from "lodash";
import MicrophoneAccessModal from "@/components/stations/MicrophoneAccessModal";
import StationMenu from "../stations/StationMenu";
import StationProgressBar from "./StationProgressBar";
import InstructionContainer from "./Instruction";
import { motion } from "framer-motion";

const MockStation = ({
  mock,
  isMockInProgress,
  instructionTimeLeft,
  removeStartButton,
  canShowInstruction,
  displayTime,
  state,
  requestMicrophoneAccess,
  micPermissionState,
  data,
  showFindings,
  openFindings,
  hideFindingsToggler,
  handleImageFindings,
  handleLabFindings,
  handlePhysicalFindings,
  handleStart,
  handleStop,
  currentStation,
  totalStations,
  isLoading,
  isNextStation,
  handlePushToTalk,
  isSessionActive,
}) => {
  const {
    whereYouAre,
    whoThePatientIs,
    additionalInfo,
    specialNote,
    whatYouMustDo,
    imageUrl,
    labs,
    exams,
  } = data;
  return (
    <motion.div
      initial={{ x: isNextStation ? "-100%" : 0, opacity: 0 }}
      animate={{ x: isLoading ? "-100%" : 0, opacity: isLoading ? 0 : 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="bg-[url('/assets/Medical-Items-background.svg')] bg-[#E5E5E5] h-svh flex flex-col items-center w-full"
    >
      {/* Top Navigation */}
      <div className="bg-white w-full ">
        <div className="w-full max-w-[700px] mx-auto flex justify-center  lg:px-0 p-6">
          <StationProgressBar
            currentStation={currentStation}
            totalStations={totalStations}
          />
        </div>
      </div>

      {/* Middle Content -  scrollable */}
      <InstructionContainer
        isMockInProgress={isMockInProgress}
        canShowInstruction={canShowInstruction}
        displayTime={displayTime}
        whereYouAre={whereYouAre}
        whoThePatientIs={whoThePatientIs}
        additionalInfo={additionalInfo}
        specialNote={specialNote}
        whatYouMustDo={whatYouMustDo}
        showFindings={showFindings}
        openFindings={openFindings}
        hideFindingsToggler={hideFindingsToggler}
        labs={labs}
        exams={exams}
        imageUrl={imageUrl}
        handleImageFindings={handleImageFindings}
        handleLabFindings={handleLabFindings}
        handlePhysicalFindings={handlePhysicalFindings}
        instructionTimeLeft={instructionTimeLeft}
      />

      <MicrophoneAccessModal
        micPermissionState={micPermissionState}
        onRequestAccess={requestMicrophoneAccess}
      />

      {/* Bottom Fixed Section */}
      <div className="w-full flex flex-col items-center mb-[50px]">
        <StationMenu
          removeStartButton={removeStartButton}
          handlePushToTalk={handlePushToTalk}
          micPermissionState={micPermissionState}
          state={state}
          mock={mock}
          handleStart={handleStart}
          handleStop={handleStop}
          isSessionActive={isSessionActive}
        />
      </div>
    </motion.div>
  );
};

export default MockStation;
