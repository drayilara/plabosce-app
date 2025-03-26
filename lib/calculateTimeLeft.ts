const calculateTimeLeft = (targetDate) => {
  const now = new Date().getTime();
  const difference = targetDate - now;

  if (difference <= 0) {
    return { days: "00", hours: "00", minutes: "00" };
  }

  const days = Math.floor(difference / (1000 * 60 * 60 * 24));
  const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((difference / (1000 * 60)) % 60);

  return { days, hours, minutes };
};

export default calculateTimeLeft;
