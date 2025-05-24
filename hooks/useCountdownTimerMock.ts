import { useState, useRef, useEffect } from "react";

export default function useCountdownTimerMock(initialMinutes: number) {
  const initialSeconds = initialMinutes * 60;
  const [secondsLeft, setSecondsLeft] = useState(initialSeconds);
  const [isPaused, setIsPaused] = useState(true);
  const [expired, setExpired] = useState(false);
  const timerRef = useRef<NodeJS.Timer | null>(null);

  // Clean up on unmount
  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  // Core ticking effect (starts/stops based on isPaused)
  useEffect(() => {
    if (!isPaused && timerRef.current === null) {
      timerRef.current = setInterval(() => {
        setSecondsLeft((prev) => {
          if (prev <= 1) {
            clearInterval(timerRef.current!);
            timerRef.current = null;
            setExpired(true);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    // if paused, clear any running interval
    if (isPaused && timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    // cleanup each cycle
    return () => {
      if (timerRef.current && isPaused) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
    };
  }, [isPaused]);

  // Imperative controls
  const startTimer = () => {
    setExpired(false);
    setSecondsLeft(initialSeconds);
    setIsPaused(false);
  };

  const resumeTimer = () => {
    if (!expired) setIsPaused(false);
  };

  const pauseTimer = () => {
    setIsPaused(true);
  };

  const resetTimer = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    setExpired(false);
    setSecondsLeft(initialSeconds);
    setIsPaused(true);
  };

  // Derived values
  const minutes = Math.floor(secondsLeft / 60);
  const seconds = secondsLeft % 60;
  const timeLeft = `${minutes.toString().padStart(2, "0")}:${seconds
    .toString()
    .padStart(2, "0")}`;
  const isTimeExpended = secondsLeft <= 0;
  const totalInitialSeconds = initialSeconds;
  const timeSpent = totalInitialSeconds - secondsLeft;
  const spentMinutes = Math.floor(timeSpent / 60);
  const spentSeconds = timeSpent % 60;
  const timeSpentFormatted = `${spentMinutes
    .toString()
    .padStart(2, "0")}:${spentSeconds.toString().padStart(2, "0")}`;

  return {
    // state
    expired,
    isPaused,

    // time values
    minutes,
    seconds,
    timeLeft,
    timeSpent: timeSpentFormatted,
    isTimeExpended,

    // controls
    startTimer,
    resumeTimer,
    pauseTimer,
    resetTimer,
  };
}
