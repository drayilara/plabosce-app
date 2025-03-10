"use client";
import AIIcon from "../icons/AIIcon";
import PreviousIcon from "../icons/PreviousIcon";
import Findings from "./Findings";
import FindingsLine from "./FindingsLine";
import _ from "lodash";
import StationMenu from "./StationMenu";
import MicrophoneAccessModal from "@/components/stations/MicrophoneAccessModal";

const Station = ({
  displayTime,
  state,
  requestMicrophoneAccess,
  micPermissionState,
  data,
  handleNavigateBack,
  handleRefresh,
  showFindings,
  openFindings,
  handleImageFindings,
  handleLabFindings,
  handlePhysicalFindings,
  handleStart,
  handleVoice,
  handleStop,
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
        <nav className="w-full max-w-5xl h-[68px] mx-auto max-lg:px-6 pb-3 pt-[22px]  justify-between items-center flex">
          <div onClick={handleNavigateBack} className="cursor-pointer">
            <PreviousIcon />
          </div>
          <div className="flex-col justify-center items-center flex">
            <span className="text-center text-[#0c0d00] text-lg font-bold">
              {_.truncate(name, {
                length: 30,
                omission: "...",
              })}
            </span>
            <span className="text-center text-[#767676] text-xs font-medium leading-none">
              {moduleName}
            </span>
          </div>
          <div
            onClick={handleRefresh}
            className="cursor-pointer w-9 h-9 rounded-full border border-[#EFEFEF] flex items-center justify-center"
          >
            <img src="/assets/History.png" />
          </div>
        </nav>
      </div>

      {/* Middle Content -  scrollable */}
      <div className="flex-grow overflow-y-scroll w-full max-lg:p-6 py-6 flex justify-center scrollbar-hide">
        <div className="w-full max-w-5xl relative md:flex md:flex-col md:items-center">
          <div className="flex flex-col items-end">
            <div className="h-[26px] pl-2 pr-3 py-1 bg-white rounded-tl-2xl rounded-tr-2xl justify-start items-center gap-0.5 flex">
              <CountDown />
              <div className="text-center text-[#0c0d00] text-xs font-bold leading-none">
                {displayTime}
              </div>
            </div>
            <div className="w-full max-w-lg p-3 bg-white rounded-tl-2xl rounded-bl-2xl rounded-br-2xl flex-col justify-start items-start gap-4 flex">
              <span className="text-[#767676] text-xs font-medium leading-none">
                Instructions
              </span>
              <div className="w-8 h-8 rounded-full bg-[#F6F6F6]"></div>
              <div className="space-y-2">
                <div className="space-y-1">
                  <h5>Where You Are</h5>
                  <p className="grow shrink basis-0 text-[#0c0d00] text-sm  leading-tight">
                    {whereYouAre}
                  </p>
                </div>

                <div className="space-y-1">
                  <h5>Who the patient is</h5>
                  <p className="grow shrink basis-0 text-[#0c0d00] text-sm leading-tight">
                    {whoThePatientIs}
                  </p>
                </div>

                <div className="space-y-1">
                  <h5>Additional Information</h5>
                  <p className="grow shrink basis-0 text-[#0c0d00] text-sm leading-tight">
                    {additionalInfo}
                  </p>
                </div>

                <div className="space-y-1">
                  <h5>Special Note</h5>
                  <p className="grow shrink basis-0 text-[#0c0d00] text-sm leading-tight">
                    {specialNote || "None"}
                  </p>
                </div>
              </div>

              <div className="self-stretch space-y-1">
                <div className="flex items-center gap-1">
                  <AIIcon />
                  <h5>What You Must Do</h5>
                </div>
                <p className="grow shrink basis-0 text-[#0c0d00] text-sm leading-tight">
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
      <div className="w-full flex flex-col items-center mb-[50px]">
        <StationMenu
          micPermissionState={micPermissionState}
          state={state}
          handleStart={handleStart}
          handleVoice={handleVoice}
          handleStop={handleStop}
        />
      </div>
    </div>
  );
};

export default Station;

const CountDown = () => {
  return (
    <div data-svg-wrapper className="relative">
      <svg
        width="18"
        height="18"
        viewBox="0 0 18 18"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M7.5 2.68382C7.18933 2.68382 6.9375 2.43198 6.9375 2.12132C6.9375 1.81066 7.18933 1.55882 7.5 1.55882H10.1516C10.4623 1.55882 10.7141 1.81066 10.7141 2.12132C10.7141 2.43198 10.4623 2.68382 10.1516 2.68382H7.5Z"
          fill="#0627EE"
        />
        <path
          d="M4.89775 3.02275C5.11742 3.24242 5.11742 3.59857 4.89775 3.81824L3.02275 5.69324C2.80308 5.91291 2.44692 5.91291 2.22725 5.69324C2.00758 5.47357 2.00758 5.11742 2.22725 4.89775L4.10225 3.02275C4.32192 2.80308 4.67808 2.80308 4.89775 3.02275Z"
          fill="#0627EE"
        />
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M9 3.7955C5.47918 3.7955 2.625 6.64968 2.625 10.1705C2.625 13.6913 5.47918 16.5455 9 16.5455C12.5208 16.5455 15.375 13.6913 15.375 10.1705C15.375 6.64968 12.5208 3.7955 9 3.7955ZM12.7431 6.57858C12.8593 6.4293 12.846 6.21692 12.7123 6.08319C12.5786 5.94946 12.3662 5.93624 12.2169 6.05235L9.83647 7.9038L8.27979 9.01572C7.99721 9.21756 7.8295 9.54345 7.8295 9.89071C7.8295 10.4846 8.31092 10.966 8.90478 10.966C9.25205 10.966 9.57793 10.7983 9.77978 10.5157L10.8917 8.95903L12.7431 6.57858Z"
          fill="#0627EE"
        />
      </svg>
    </div>
  );
};
