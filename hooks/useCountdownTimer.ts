import { useState, useEffect } from "react";

/**
 * A simple countdown timer that starts at initialMinutes * 60,
 * and decrements each second while isSessionActive is true.
 *
 * Returns:
 * - minutes: number
 * - seconds: number
 * - resetTimer: function to manually reset the timer
 */
export default function useCountdownTimer(
  initialMinutes,
  isSessionActive,
  onExpire
) {
  const [timeLeft, setTimeLeft] = useState(initialMinutes * 60);

  // Whenever initialMinutes changes (e.g., station changes), reset the time.
  useEffect(() => {
    setTimeLeft(initialMinutes * 60);
  }, [initialMinutes]);

  useEffect(() => {
    let timerId;

    if (isSessionActive) {
      // Start ticking every second
      timerId = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            clearInterval(timerId);
            // Call onExpire if needed
            if (onExpire) onExpire();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      // If session not active, optionally reset or pause
      // If you want to keep the last timeLeft, do nothing here.
      // If you want to reset, uncomment:
      // setTimeLeft(initialMinutes * 60);
    }

    // Cleanup on unmount or if dependencies change
    return () => {
      if (timerId) clearInterval(timerId);
    };
  }, [isSessionActive, onExpire, initialMinutes]);

  // Optional helper to reset back to initialMinutes
  const resetTimer = () => setTimeLeft(initialMinutes * 60);

  // Calculate mm:ss
  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;

  return { minutes, seconds, resetTimer };
}
