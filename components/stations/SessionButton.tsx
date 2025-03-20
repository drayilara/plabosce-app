import LoadingIcon from "@/components/icons/Loading";
import StartIcon from "@/components/icons/Start";

export default function SessionButton({
  mock,
  removeStartButton,
  state,
  handleStart,
  handleStop,
  micPermissionState,
}) {
  if (state === "start" && mock && removeStartButton) {
    return null;
  }

  const isDisabled = state === "loading" || micPermissionState !== "granted";

  let buttonClass =
    "inline-flex items-center justify-center gap-[10px] px-[32px] py-[16px] text-[16px] font-[700] rounded-[100px] transition-all focus:outline-none focus:ring-2 disabled:cursor-not-allowed";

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
        " bg-[#E9340C] text-white hover:brightness-110 active:scale-95";
      content = <>End session</>;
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
    <button
      type="button"
      disabled={isDisabled}
      onClick={onClick}
      className={buttonClass}
    >
      {content}
    </button>
  );
}
