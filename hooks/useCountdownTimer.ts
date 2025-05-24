import { useState, useEffect } from "react";

export default function useCountdownTimer(
  initialMinutes,
  isSessionActive
) {
  const [secondsLeft, setSecondsLeft] = useState(initialMinutes * 60);
  const [isPaused, setIsPaused] = useState(true);
  const [expired, setExpired] = useState(false);

  useEffect(() => {
    setSecondsLeft(initialMinutes * 60);
    setExpired(false);
    setIsPaused(true);
  }, [initialMinutes]);

  useEffect(() => {
    let timerId;

    if (isSessionActive && !isPaused) {
      timerId = setInterval(() => {
        setSecondsLeft((prev) => {
          if (prev <= 1) {
            clearInterval(timerId);
            setExpired(true);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }

    return () => {
      if (timerId) clearInterval(timerId);
    };
  }, [isSessionActive, isPaused]);

  const startTimer = () => {
    setExpired(false);
    setSecondsLeft(initialMinutes * 60);
    setIsPaused(false);
  };

  const resetTimer = () => {
    setSecondsLeft(initialMinutes * 60);
    setExpired(false);
    setIsPaused(true);
  };

  const pauseTimer = () => setIsPaused(true);
  const resumeTimer = () => setIsPaused(false);

  const minutes = Math.floor(secondsLeft / 60);
  const seconds = secondsLeft % 60;

  const formattedMinutes = minutes.toString().padStart(2, "0");
  const formattedSeconds = seconds.toString().padStart(2, "0");
  const timeLeft = `${formattedMinutes}:${formattedSeconds}`;

  const isTimeExpended = secondsLeft <= 0;

  const totalInitialSeconds = initialMinutes * 60;
  const timeSpent = totalInitialSeconds - secondsLeft;
  const spentMinutes = Math.floor(timeSpent / 60);
  const spentSeconds = timeSpent % 60;
  const timeSpentFormatted = `${spentMinutes
    .toString()
    .padStart(2, "0")}}:${spentSeconds.toString().padStart(2, "0")}`;

  return {
    minutes,
    seconds,
    timeSpent: timeSpentFormatted,
    resetTimer,
    pauseTimer,
    resumeTimer,
    startTimer,
    timeLeft,
    isTimeExpended,
    expired
  };
}
