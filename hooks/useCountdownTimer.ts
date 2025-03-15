import { useState, useEffect } from "react";

export default function useCountdownTimer(
  initialMinutes,
  isSessionActive,
  onExpire
) {
  const [timeLeft, setTimeLeft] = useState(initialMinutes * 60);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    setTimeLeft(initialMinutes * 60);
  }, [initialMinutes]);

  useEffect(() => {
    let timerId;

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

    return () => {
      if (timerId) clearInterval(timerId);
    };
  }, [isSessionActive, isPaused, onExpire, initialMinutes]);

  const resetTimer = () => {
    setTimeLeft(initialMinutes * 60);
    setIsPaused(false);
  };
  const pauseTimer = () => setIsPaused(true);
  const resumeTimer = () => setIsPaused(false);

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;

  const timeSpent = initialMinutes * 60 - timeLeft;
  const spentMinutes = Math.floor(timeSpent / 60);
  const spentSeconds = timeSpent % 60;
  const timeSpentFormatted = `${spentMinutes
    .toString()
    .padStart(2, "0")}:${spentSeconds.toString().padStart(2, "0")}`;

  return {
    minutes,
    seconds,
    timeSpent: timeSpentFormatted,
    resetTimer,
    pauseTimer,
    resumeTimer,
  };
}
