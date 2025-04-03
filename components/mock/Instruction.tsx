import AIIcon from "../icons/AIIcon";
import _ from "lodash";
import CountDown from "../icons/Countdown";
import FindingsLine from "../stations/FindingsLine";
import Findings from "../stations/Findings";
import PomodoroTimer from "./PomodoroTimer";

const PLAB_INSTRUCTION_TIME_IN_SECS = 90;

export default function InstructionContainer({
  canShowInstruction,
  isMockInProgress,
  displayTime,
  whereYouAre,
  whoThePatientIs,
  additionalInfo,
  specialNote,
  whatYouMustDo,
  showFindings,
  openFindings,
  hideFindingsToggler,
  labs,
  exams,
  imageUrl,
  handleImageFindings,
  handleLabFindings,
  handlePhysicalFindings,
  instructionTimeLeft,
}) {
  return (
    <div className="flex-grow overflow-y-scroll w-full max-lg:p-6 py-6 flex justify-center scrollbar-hide">
      {canShowInstruction ? (
        <div className="w-full max-w-5xl relative md:flex md:flex-col md:items-center">
          {/* Your instructions UI */}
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
                  <p className="grow shrink basis-0 text-[#0c0d00] text-sm leading-tight">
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
          {hideFindingsToggler ? (
            <div className="w-full flex items-center justify-center">
              <PomodoroTimer
                timeLeft={instructionTimeLeft}
                totalSeconds={PLAB_INSTRUCTION_TIME_IN_SECS}
              />
            </div>
          ) : (
            <FindingsLine
              showFindings={showFindings}
              openFindings={openFindings}
            />
          )}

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
        </div>
      ) : (
        // Only show BeginInstruction if isMockInProgress is false
        !isMockInProgress && <BeginInstruction />
      )}
    </div>
  );
}






const BeginInstruction = () => {
  return (
    <div className="w-full max-w-5xl relative md:flex md:flex-col md:items-center">
          <div className="w-full max-w-lg p-6 bg-white rounded-tl-2xl rounded-bl-2xl rounded-br-2xl flex flex-col items-center gap-4 shadow-md">
            <h2 className="text-2xl font-bold text-[#0c0d00] text-center">
              Press "start mock" to begin
            </h2>
            <p className="text-sm text-[#767676] text-center">
              Your instruction will appear here once your mocks start.
            </p>
          </div>
        </div>
  )
}