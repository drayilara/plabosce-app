import LoadingIcon from "@/components/icons/Loading";
import StartIcon from "@/components/icons/Start";
import Button from "@/components/shared/Button";

export default function SessionButton({
  mock,
  removeStartButton,
  state,
  handleStart,
  handleStop,
  micPermissionState,
  handlePushToTalk,
  isSessionActive,
}) {
  if (state === "start" && mock && removeStartButton) {
    return null;
  }

  const isDisabled = state === "loading" || micPermissionState !== "granted";

  let buttonClass =
    "inline-flex items-center justify-center gap-[10px] px-[28px] py-[12px] text-[16px] font-[700] rounded-[100px] transition-all focus:outline-none focus:ring-2 disabled:cursor-not-allowed";

  let content;
  let onClick;

  switch (state) {
    case "loading":
      buttonClass += " bg-black text-white";
      content = (
        <>
          <span>Loading</span>
          <LoadingIcon />
        </>
      );
      break;
    case "stop":
      buttonClass +=
        " bg-[#E9340C] text-white hover:brightness-110 active:scale-95 min-w-max";
      content = <span>End session</span>;
      onClick = handleStop;
      break;
    default:
      buttonClass +=
        " bg-[#DAFC08] text-black hover:brightness-110 active:scale-95";
      content = (
        <>
          <span>{mock ? "Start mock" : "Start"}</span>
          <StartIcon />
        </>
      );
      onClick = handleStart;
      break;
  }

  return (
    <section className="flex flex-col justify-center items-center">
    <div className="flex items-center justify-center gap-2 max-w-full">
      <button
        type="button"
        disabled={isDisabled}
        onClick={onClick}
        className={buttonClass}
      >
        {content}
      </button>

      {isSessionActive && (
        <button
          className={`"inline-flex items-center justify-center gap-[10px] px-[28px] py-[12px] text-[16px] font-[700] rounded-[100px] transition-all focus:outline-none focus:ring-2 disabled:cursor-not-allowed text-[#0c0d00] bg-white`}
          onClick={handlePushToTalk}
        >
          Force to speak
        </button>
      )}
    </div>

    {isSessionActive && <p className="mt-4 text-xs text-center">Use the "Force" button only if you don´t get a response after about 5s.</p>}
    </section>
  );
}
