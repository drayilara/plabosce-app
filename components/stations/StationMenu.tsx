import Record from "../icons/Record";
import StopIcon from "../icons/StopIcon";
import VoiceIcon from "../icons/VoiceIcon";
import StationsToolTip from "./StationsTooltip";
import SessionButton from "@/components/stations/SessionButton"

const StationMenu = ({ handleStart, handleVoice, handleStop, state, micPermissionState }) => {
  return (
      <SessionButton state={state} 
      handleStart={handleStart} 
      handleStop={handleStop} 
      micPermissionState={micPermissionState} 
      />
  );
};

export default StationMenu;
