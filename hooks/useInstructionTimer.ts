import { useState, useRef, useEffect } from "react";

export default function useInstructionCountdownTimer(
  initialSeconds: number,
  isTimerOn = false
) {
  const [secondsLeft, setSecondsLeft] = useState(initialSeconds);
  const [isInstructionRunning, setIsInstructionRunning] = useState(false);
  const timerRef = useRef<NodeJS.Timer | null>(null);

  // Utility to format seconds into mm:ss
  const formatTime = (secs: number) => {
    const minutes = Math.floor(secs / 60);
    const seconds = secs % 60;
    return `${minutes.toString().padStart(2, "0")}m :${seconds
      .toString()
      .padStart(2, "0")}s`;
  };

  const timeLeft = formatTime(secondsLeft);
  const isInstructionComplete = secondsLeft === 0;

  // Starts the instruction countdown timer.
  const startInstructionTimer = () => {
    if (timerRef.current !== null) return; // already running
    setIsInstructionRunning(true);
    timerRef.current = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timerRef.current!);
          timerRef.current = null;
          setIsInstructionRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  // Stops the instruction countdown timer.
  const stopInstructionTimer = () => {
    if (timerRef.current !== null) {
      clearInterval(timerRef.current);
      timerRef.current = null;
      setIsInstructionRunning(false);
    }
  };

  // Resets the timer to the initial value and stops any running timer.
  const resetInstructionTimer = () => {
    stopInstructionTimer();
    setSecondsLeft(initialSeconds);
  };

  // Auto-start when `isTimerOn` flips to true
  useEffect(() => {
    if (isTimerOn) {
      startInstructionTimer();
    }
  }, [isTimerOn]);

  // Auto-stop when `isTimerOn` flips to false
  useEffect(() => {
    if (!isTimerOn) {
      stopInstructionTimer();
    }
  }, [isTimerOn]);

  // Clean up on unmount.
  useEffect(() => {
    return () => {
      stopInstructionTimer();
    };
  }, []);

  return {
    timeLeft,
    startInstructionTimer,
    stopInstructionTimer,
    resetInstructionTimer,
    isInstructionComplete,
    isInstructionRunning,
  };
}
