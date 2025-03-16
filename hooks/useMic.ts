import { useState, useEffect, useCallback } from "react";

export default function useMicrophone() {
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [isMuted, setIsMuted] = useState(false);

  /**
   * Request microphone access.
   * If successful, store the resulting stream in state.
   */
  const getMicStream = useCallback(async () => {
    try {
      const newStream = await navigator.mediaDevices.getUserMedia({ audio: true });
      setStream(newStream);
      setIsMuted(false);
    } catch (error) {
      console.error("Error accessing mic:", error);
      throw error; // so the caller can handle / display
    }
  }, []);

  /**
   * Mute all audio tracks in the current stream.
   */
  const muteMic = useCallback(() => {
    if (!stream) return;
    stream.getAudioTracks().forEach((track) => {
      track.enabled = false;
    });
    setIsMuted(true);
  }, [stream]);

  /**
   * Unmute all audio tracks in the current stream.
   */
  const unmuteMic = useCallback(() => {
    if (!stream) return;
    stream.getAudioTracks().forEach((track) => {
      track.enabled = true;
    });
    setIsMuted(false);
  }, [stream]);

  /**
   * Stop all tracks and release the stream.
   */
  const stopMic = useCallback(() => {
    if (!stream) return;
    stream.getTracks().forEach((track) => track.stop());
    setStream(null);
    setIsMuted(false);
  }, [stream]);

  return {
    stream,
    isMuted,
    getMicStream,
    muteMic,
    unmuteMic,
    stopMic,
  };
}
