import Record from "../icons/Record";
import StopIcon from "../icons/StopIcon";
import VoiceIcon from "../icons/VoiceIcon";
import StationsToolTip from "./StationsTooltip";

const StationMenu = ({ handleRecord, handleVoice, handleStop }) => {
  return (
    <div className="w-[172px] h-[52px] p-2 bg-white rounded-[100px] justify-start items-center gap-6 flex">
      <StationsToolTip />
      <button data-tooltip-id="lesson-tooltip" onClick={handleRecord}>
        <Record />
      </button>
      <button onClick={handleVoice}>
        <VoiceIcon />
      </button>
      <button onClick={handleStop}>
        <StopIcon />
      </button>
    </div>
  );
};

export default StationMenu;
