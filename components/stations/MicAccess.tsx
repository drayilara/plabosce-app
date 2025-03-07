export default function MicrophoneAccessPrompt({
  micPermissionState,
  onRequestAccess,
}) {
  // If we already have permission, we don't render anything
  if (micPermissionState === "granted") {
    return null;
  }

  // If user has denied permission, we show a simple message
  if (micPermissionState === "denied") {
    return (
      <div className="flex flex-col items-center justify-center bg-white text-black p-4">
        <p className="text-lg font-medium mb-2">Microphone access is denied.</p>
        <p className="text-center">
          Please enable microphone access in your browser’s settings.
        </p>
      </div>
    );
  }

  if (micPermissionState === "unknown" || micPermissionState === "prompt") {
    return (
      <div className="flex flex-col items-center justify-center bg-[#1F1F1F] text-white p-4">
        <div className="flex items-center justify-center w-16 h-16 rounded-md bg-red-800 mb-6">
          {/* Microphone Icon */}
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="w-6 h-6 text-red-200"
            fill="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              fillRule="evenodd"
              d="M7 7a5 5 0 0 1 10 0v4a5 5 0 0 1-10 0V7Zm5-3a3 3 0 0 0-3 3v4a3 3 0 1 0 6 0V7a3 3 0 0 0-3-3Z"
              clipRule="evenodd"
            />
            <path d="M11 19.945V21a1 1 0 1 0 2 0v-1.055a9.008 9.008 0 0 0 7.345-5.57 1 1 0 0 0-1.854-.75A7.002 7.002 0 0 1 12 18h-.003a7.003 7.003 0 0 1-6.489-4.375 1 1 0 1 0-1.853.75A9.008 9.008 0 0 0 11 19.945Z" />
          </svg>
        </div>
        <p className="text-lg font-medium mb-4 text-center">
          <span>We need your microphone to continue.</span> 
          <span>Please click the button below and then click allow in the browser popup.</span>
        </p>
        <button
          onClick={onRequestAccess}
          className="
            bg-red-700 
            hover:bg-red-600
            text-white 
            font-semibold 
            py-2 px-5 
            rounded-md
            focus:outline-none 
            focus:ring-2 
            focus:ring-red-500 
            transition
          "
        >
          Enable microphone
        </button>
      </div>
    );
  }

  // Fallback (shouldn’t happen if you covered all states)
  return null;
}
 