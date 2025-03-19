import LoadingIcon from "@/components/icons/Loading"
import StartIcon from "@/components/icons/Start"

export default function SessionButton({
  mock,
  state, // "start" | "loading" | "stop"
  handleStart,
  handleStop,
  micPermissionState, // "granted", "denied", etc.
}) {
  // Disable the button if loading or no mic permission
  const isDisabled = state === "loading" || micPermissionState !== "granted";

  // Base classes for all buttons
  let buttonClass = `
    inline-flex items-center justify-center gap-[10px]
    px-[32px] py-[16px] text-[16px] font-[700] rounded-[100px]
    transition-all focus:outline-none focus:ring-2
    disabled:cursor-not-allowed
  `;

  let content;
  let onClick;

  switch (state) {
    case "loading":
      // Black button w/ white text + spinner
      buttonClass += " bg-black text-white";
      content = (
        <>
          <span>Loading</span>
          <LoadingIcon />
        </>
      );
      // No click action in loading state
      onClick = undefined;
      break;

    case "stop":
      // Red button w/ white text
      buttonClass +=
        " bg-[#E9340C] text-white hover:brightness-110 active:scale-95";
      content = <>End session</>;
      onClick = handleStop;
      break;

    default: // "start"
      // Lime button w/ black text, “wave” icon on right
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
