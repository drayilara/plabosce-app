export default function SessionButton({ 
    state, 
    handleStart, 
    handleStop, 
    micPermissionState,
}) {
  const renderContent = () => {
    if (state === "loading") {
      return (
        <div className="flex items-center justify-center">
          {/* Tailwind spinner */}
          <svg
            className="animate-spin h-5 w-5 text-black"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 0 1 8-8v4l3.5-3.5L12 0V4
                 a8 8 0 0 1 0 16v4l3.5-3.5L12 20v4
                 a8 8 0 0 1-8-8z"
            />
          </svg>
        </div>
      );
    }

    if (state === "stop") {
      return (
        <div className="flex items-center gap-1">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="1em"
            height="1em"
            fill="currentColor"
            viewBox="0 0 24 24"
          >
            <rect x="6" y="6" width="12" height="12" rx="1" />
          </svg>
          <span>Stop session</span>
        </div>
      );
    }

    // Default to 'start'
    return (
      <div className="flex items-center gap-1">
        {/* "Play" icon */}
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="1em"
          height="1em"
          fill="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            fillRule="evenodd"
            d="M12 2C6.477 2 2 6.477 2 
               12s4.477 10 10 10 10-4.477 
               10-10S17.523 2 12 2ZM9.5 
               9.332v5.336a1 1 0 0 0 
               1.54.841l4.152-2.668a1 1 0 
               0 0 0-1.682L11.04 8.49a1 
               1 0 0 0-1.541.842Z"
            clipRule="evenodd"
          />
        </svg>
        <span>
          Start <span className="hidden xs:inline">session</span>
        </span>
      </div>
    );
  };

  return (
    <button
      type="button"
      onClick={
      state === "start"
            ? handleStart
            : state === "stop"
            ? handleStop
            : state === "loading"
            ? undefined
            : undefined
        }
      disabled={(state === "loading") || (micPermissionState !== "granted")}
      className={`
        flex items-center justify-center gap-2 min-w-[120px]
        bg-[#DAFC08] text-black font-medium
        px-4 py-2 rounded-md
        hover:brightness-95
        active:scale-95
        disabled:cursor-not-allowed
        transition-all
      `}
    >
      {renderContent()}
    </button>
  );
}
