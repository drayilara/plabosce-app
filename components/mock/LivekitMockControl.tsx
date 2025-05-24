import React from "react";
import { MdMicOff, MdMicNone } from "react-icons/md";
import StationPlayIcon from "@/components/icons/StationPlayIcon";
import LoadingIcon from "@/components/icons/Loading";
import WaveformBars from "@/components/stations/LivekitParticipantAudioTrack"

const LivekitMockControls = ({
  inConversation,
  isLoading,
  isMuted,
  showMicOptions,
  trackReferences,
  localParticipant,
  handleToggleMute,
  setShowMicOptions,
  openConfirmationModal,
  handleStartFirstStation,
  currentStation,
  isInstructionRunning,
}) => {

    console.log("isInstructionRunning", isInstructionRunning)

    if(isInstructionRunning) {
        return null 
    }

    if (!isLoading && currentStation === 1 && !inConversation) {
        return (
        <button
            onClick={handleStartFirstStation}
            className="flex items-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-white font-medium py-3 px-6 rounded-[12px] transition-colors duration-200"
        >
            <StationPlayIcon />
            Click to start mock
        </button>
        );
    }

    if (isLoading) {
        return (
        <button
            disabled={true}
            className="flex items-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-white font-medium py-3 px-6 rounded-[12px] transition-colors duration-200"
        >
            <LoadingIcon />
            Loading...
        </button>
        );
    }

  return (
    <div className="flex items-center gap-2">
      <div className="bg-zinc-900 rounded-full flex items-center p-2 pr-4">
        <button
          onClick={handleToggleMute}
          className="p-2 text-white hover:bg-zinc-800 rounded-full transition-colors"
        >
          {isMuted ? <MdMicOff /> : <MdMicNone />}
        </button>
        <div className="flex items-center gap-2 ml-1 min-w-[100px]">
          <WaveformBars
            track={trackReferences}
            participant={localParticipant}
          />
        </div>
        <button
          onClick={() => setShowMicOptions(!showMicOptions)}
          className="p-2 text-white hover:bg-zinc-800 rounded-full transition-colors"
        >
          <DownIcon />
        </button>
      </div>
      <button
        onClick={openConfirmationModal}
        className="bg-red-800 hover:bg-red-900 p-4 rounded-lg transition-colors"
      >
        <CancelIcon />
      </button>
    </div>
  );
};



export const DownIcon = () => {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 16 17"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M10.667 7.16666L8.00033 9.83332L5.33366 7.16666"
        stroke="#fff"
        strokeWidth="1.33333"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeOpacity="0.8"
      />
    </svg>
  );
};

export const CancelIcon = () => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth={1.5}
      stroke="white"
      className="size-6"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M6 18 18 6M6 6l12 12"
      />
    </svg>
  );
};

export default LivekitMockControls;