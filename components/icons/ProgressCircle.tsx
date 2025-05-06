const InProgressCircle = ({ progress }) => {
  const radius = 6; // Adjusted radius
  const strokeWidth = 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (progress / 100) * circumference;

  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 14 14"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Background Circle */}
      <circle
        cx="7"
        cy="7"
        r={radius}
        fill="transparent"
        stroke="#EB7100"
        strokeOpacity="0.1"
        strokeWidth={strokeWidth}
      />
      {/* Progress Circle */}
      <circle
        cx="7"
        cy="7"
        r={radius}
        fill="transparent"
        stroke="#EB7100"
        strokeWidth={strokeWidth}
        strokeDasharray={circumference}
        strokeDashoffset={offset}
        strokeLinecap="round"
        transform="rotate(-90 7 7)"
      />
    </svg>
  );
};

export default InProgressCircle;

export const NotStartedEllipse = () => {
  return (
    <svg
      width="15"
      height="15"
      viewBox="0 0 15 15"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <circle
        cx="7.5"
        cy="7.5"
        r="6.15"
        stroke="#E5E5E5"
        strokeWidth="1.7"
        strokeDasharray="10 1.4"
      />
    </svg>
  );
};

export const CompletedCircle = () => {
  return (
    <svg
      width="15"
      height="15"
      viewBox="0 0 15 15"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect x="0.5" y="0.5" width="14" height="14" rx="7" fill="#00AA4B" />
      <path
        d="M4.38867 7.49999L6.58856 9.69987L10.9881 5.30008"
        stroke="white"
        strokeWidth="1.03704"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};
