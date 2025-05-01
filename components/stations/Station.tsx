"use client";
import AIIcon from "../icons/AIIcon";
import PreviousIcon from "../icons/PreviousIcon";
import Findings from "./Findings";
import FindingsLine from "./FindingsLine";
import _ from "lodash";
import StationMenu from "./StationMenu";
import MicrophoneAccessModal from "@/components/stations/MicrophoneAccessModal";
import CountDown from "../icons/Countdown";
import Button from "@/components/shared/Button";
import InstructionIcon from "@/components/icons/Instruction";

const Station = ({
  displayTime,
  state,
  requestMicrophoneAccess,
  micPermissionState,
  data,
  handleNavigateBack,
  handlePastAttempts,
  showFindings,
  openFindings,
  handleImageFindings,
  handleLabFindings,
  handlePhysicalFindings,
  handleStart,
  handleStop,
  handlePushToTalk,
  isSessionActive,
}) => {
  const {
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
  } = data;
  return (
    <div className="bg-[url('/assets/Medical-Items-background.svg')] bg-[#E5E5E5] h-svh flex flex-col items-center w-full">
      {/* Top Navigation */}
      <div className="bg-white w-full ">
        <nav className="w-full max-w-[700px]  mx-auto max-lg:px-6 pb-3 pt-[22px]  justify-between items-center flex">
          <div onClick={handleNavigateBack} className="cursor-pointer">
            <PreviousIcon />
          </div>
          <div className="flex-col justify-center items-center flex">
            <h3 className="text-center text-[#0c0d00] text-lg font-bold">
              {_.truncate(name, {
                length: 30,
                omission: "...",
              })}
            </h3>
            <span className="text-center text-[#767676] text-xs font-medium leading-none">
              {moduleName}
            </span>
          </div>
          <div></div>
          {/* <div
            onClick={handlePastAttempts}
            className="cursor-pointer w-9 h-9 rounded-full border border-[#EFEFEF] flex items-center justify-center"
          >
            <img src="/assets/History.png" />
          </div> */}
        </nav>
      </div>

      {/* Middle Content -  scrollable */}
      <div className="flex-grow overflow-y-scroll w-full max-lg:p-6 py-6 flex justify-center scrollbar-hide">
        <div className="w-full max-w-[700px] relative md:flex md:flex-col md:items-center">
          <div className="flex flex-col items-end">
            <div className="h-[26px] pl-2 pr-3 py-1 bg-white rounded-tl-2xl rounded-tr-2xl justify-start items-center gap-0.5 flex">
              <CountDown />
              <div className="text-center text-[#0c0d00] text-xs font-bold leading-none">
                {displayTime}
              </div>
            </div>
            <div className="w-full max-w-lg p-3 bg-white rounded-tl-2xl rounded-bl-2xl rounded-br-2xl flex-col justify-start items-start gap-4 flex text-sm">
              <span className="text-[#767676] text-xs font-medium leading-none">
                Instructions
              </span>
              <div className="w-8 h-8 flex items-center justify-center rounded-full bg-[#F6F6F6]">
                <InstructionIcon />
              </div>
              <div className="space-y-2">
                <div className="space-y-1">
                  <h5>Where You Are</h5>
                  <p className="grow shrink basis-0 text-[#0c0d00] text-xs  leading-tight">
                    {whereYouAre}
                  </p>
                </div>

                <div className="space-y-1">
                  <h5>Who the patient is</h5>
                  <p className="grow shrink basis-0 text-[#0c0d00] text-xs leading-tight">
                    {whoThePatientIs}
                  </p>
                </div>

                <div className="space-y-1">
                  <h5>Additional Information</h5>
                  <p className="grow shrink basis-0 text-[#0c0d00] text-xs leading-tight">
                    {additionalInfo}
                  </p>
                </div>

                <div className="space-y-1">
                  <h5>Special Note</h5>
                  <p className="grow shrink basis-0 text-[#0c0d00] text-xs leading-tight">
                    {specialNote || "None"}
                  </p>
                </div>
              </div>

              <div className="self-stretch space-y-1">
                <div className="flex items-center gap-1">
                  <h5>What You Must Do</h5>
                </div>
                <p className="grow shrink basis-0 text-[#0c0d00] text-xs leading-tight">
                  {whatYouMustDo}
                </p>
              </div>
            </div>
          </div>
          <FindingsLine
            showFindings={showFindings}
            openFindings={openFindings}
          />
          {showFindings && (
            <div className="w-full items-center justify-center flex">
              <Findings
                labs={labs}
                exams={exams}
                imageUrl={imageUrl}
                handleImageFindings={handleImageFindings}
                handleLabFindings={handleLabFindings}
                handlePhysicalFindings={handlePhysicalFindings}
              />
            </div>
          )}
          <MicrophoneAccessModal
            micPermissionState={micPermissionState}
            onRequestAccess={requestMicrophoneAccess}
          />
        </div>
      </div>

      {/* Bottom Fixed Section */}
      <div className="w-full flex justify-center items-center sm:mb-[30px] ">
        <StationMenu
          micPermissionState={micPermissionState}
          state={state}
          handleStart={handleStart}
          handleStop={handleStop}
          handlePushToTalk={handlePushToTalk}
          isSessionActive={isSessionActive}
        />
      </div>
    </div>
  );
};

export default Station;
