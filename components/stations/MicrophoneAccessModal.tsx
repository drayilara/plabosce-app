import MicrophoneDeniedModal from "./MicrophoneDeniedModal";
import EnableMicModal from "./EnableMicModal";

export default function MicrophoneAccessModal({
  micPermissionState,
  onRequestAccess,
}) {
  // If permission is granted, show nothing
  if (micPermissionState === "granted") {
    return null;
  }

  // If permission is denied, show the “access denied” modal
  if (micPermissionState === "denied") {
    return <MicrophoneDeniedModal open={true} />;
  }

  // If permission is unknown or we need to prompt, show the “enable mic” modal
  if (micPermissionState === "unknown" || micPermissionState === "prompt") {
    return <EnableMicModal open={true} onRequestAccess={onRequestAccess} />;
  }

  // Fallback
  return null;
}
