import { useState, useEffect } from "react";

/**
 * A countdown timer that:
 * - Starts at initialMinutes * 60
 * - Decrements each second while:
 *   - isSessionActive is true, AND
 *   - NOT paused
 *
 * Exposes:
 * - minutes, seconds
 * - resetTimer(): to reset back to initialMinutes
 * - pauseTimer(): to pause countdown
 * - resumeTimer(): to resume countdown
 */
export default function useCountdownTimer(
  initialMinutes,
  isSessionActive,
  onExpire
) {
  const [timeLeft, setTimeLeft] = useState(initialMinutes * 60);
  const [isPaused, setIsPaused] = useState(false);

  // Whenever initialMinutes changes (e.g., station changes), reset the time
  useEffect(() => {
    setTimeLeft(initialMinutes * 60);
  }, [initialMinutes]);

  useEffect(() => {
    let timerId;

    // Only tick if session is active AND we are not paused
    if (isSessionActive && !isPaused) {
      timerId = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            clearInterval(timerId);
            if (onExpire) onExpire();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }

    // Cleanup on unmount or any dependency changes
    return () => {
      if (timerId) clearInterval(timerId);
    };
  }, [isSessionActive, isPaused, onExpire, initialMinutes]);

  // Resets the timer to initialMinutes
  const resetTimer = () => {
    setTimeLeft(initialMinutes * 60);
    setIsPaused(false);
  };

  // Pause/resume helpers
  const pauseTimer = () => setIsPaused(true);
  const resumeTimer = () => setIsPaused(false);

  // Convert raw seconds to mm:ss
  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;

  return {
    minutes,
    seconds,
    resetTimer,
    pauseTimer,
    resumeTimer,
  };
}
