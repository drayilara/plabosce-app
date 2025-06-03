// @ts-nocheck
import { useState, useEffect, useRef } from "react";

export default function useCountdownTimer(initialMinutes = 0) {
  const toSeconds = (m) => Math.max(0, Math.round(m * 60));

  const [totalSeconds, setTotalSeconds] = useState(toSeconds(initialMinutes));
  const [secondsLeft, setSecondsLeft] = useState(totalSeconds);
  const [isPaused, setIsPaused] = useState(true);
  const [expired, setExpired] = useState(false);
  const timerRef = useRef(null);

  useEffect(() => {
    if (!isPaused && timerRef.current === null) {
      timerRef.current = setInterval(() => {
        setSecondsLeft((prev) => {
          if (prev <= 1) {
            clearInterval(timerRef.current);
            timerRef.current = null;
            setExpired(true);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }

    if (isPaused && timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isPaused]);

  const startTimer = (minutes = initialMinutes) => {
    const secs = toSeconds(minutes);
    setTotalSeconds(secs);
    setSecondsLeft(secs);
    setExpired(false);
    setIsPaused(false);
  };

  const resetTimer = (minutes = initialMinutes) => {
    const secs = toSeconds(minutes);
    setTotalSeconds(secs);
    setSecondsLeft(secs);
    setExpired(false);
    setIsPaused(true);
  };

  const pauseTimer = () => setIsPaused(true);
  const resumeTimer = () => {
    if (!expired) setIsPaused(false);
  };

  const minutes = Math.floor(secondsLeft / 60);
  const seconds = secondsLeft % 60;
  const timeLeft = `${minutes.toString().padStart(2, "0")}:${seconds
    .toString()
    .padStart(2, "0")}`;

  const isTimeExpended = secondsLeft <= 0;

  const timeSpent = totalSeconds - secondsLeft;
  const spentMinutes = Math.floor(timeSpent / 60);
  const spentSeconds = timeSpent % 60;
  const timeSpentFormatted = `${spentMinutes
    .toString()
    .padStart(2, "0")}m : ${spentSeconds.toString().padStart(2, "0")}s`;

  return {
    minutes,
    seconds,
    timeLeft,
    timeSpent: timeSpentFormatted,
    expired,
    isTimeExpended,
    startTimer,
    resetTimer,
    pauseTimer,
    resumeTimer,
  };
}
