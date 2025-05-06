import { useState, useEffect } from "react";

export default function useCountdownTimer(
  initialMinutes,
  isSessionActive
) {
  // Rename our internal state to avoid confusion with the new timeLeft string
  const [secondsLeft, setSecondsLeft] = useState(initialMinutes * 60);
  const [isPaused, setIsPaused] = useState(false);
  const [expired, setExpired] = useState(false)

  useEffect(() => {
    setSecondsLeft(initialMinutes * 60);
  }, [initialMinutes]);

  useEffect(() => {
    let timerId;

    if (isSessionActive && !isPaused) {
      timerId = setInterval(() => {
        setSecondsLeft((prev) => {
          if (prev <= 1) {
            clearInterval(timerId);
            setExpired(true)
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

  const resetTimer = () => {
    setSecondsLeft(initialMinutes * 60);
    setIsPaused(false);
  };
  const pauseTimer = () => setIsPaused(true);
  const resumeTimer = () => setIsPaused(false);

  // Calculate numeric minutes and seconds
  const minutes = Math.floor(secondsLeft / 60);
  const seconds = secondsLeft % 60;

  // Format time left as mm:ss
  const formattedMinutes = minutes.toString().padStart(2, "0");
  const formattedSeconds = seconds.toString().padStart(2, "0");
  const timeLeft = `${formattedMinutes}:${formattedSeconds}`;

  // Determine if the time has run out
  const isTimeExpended = secondsLeft <= 0;

  // Calculate total time spent (reverse of secondsLeft)
  const totalInitialSeconds = initialMinutes * 60;
  const timeSpent = totalInitialSeconds - secondsLeft;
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
    timeLeft, 
    isTimeExpended,
    expired
  };
}
