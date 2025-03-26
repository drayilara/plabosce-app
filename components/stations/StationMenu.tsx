import Record from "../icons/Record";
import StopIcon from "../icons/StopIcon";
import VoiceIcon from "../icons/VoiceIcon";
import StationsToolTip from "./StationsTooltip";
import SessionButton from "@/components/stations/SessionButton"

const StationMenu = ({ 
  handleStart, 
  handleStop, 
  state, 
  micPermissionState, 
  mock = false, 
  removeStartButton = false, 
  handlePushToTalk,
  isSessionActive
}) => {
  return (
    <SessionButton
      removeStartButton={removeStartButton}
      state={state} 
      mock={mock}
      handleStart={handleStart} 
      handleStop={handleStop} 
      micPermissionState={micPermissionState} 
      handlePushToTalk={handlePushToTalk}
      isSessionActive={isSessionActive}
      />
  );
};

export default StationMenu;
