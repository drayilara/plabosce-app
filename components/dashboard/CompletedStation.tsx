import FlagIcon from "../icons/FlagIcon";

const CompletedStation = ({ completedStations, totalStations }) => {
  const percentage =
    totalStations > 0
      ? Math.ceil((completedStations / totalStations) * 100)
      : 0;

  return (
    <div className="self-stretch p-3 bg-white rounded-2xl flex justify-between items-center overflow-hidden">
      <div className="flex flex-col justify-center items-start gap-3">
        <span className="justify-start text-[#767676] text-[10px] font-medium  leading-[14px]">
          Stations Completed
        </span>
        <div className="flex justify-start items-center gap-1.5">
          <FlagIcon />
          <div>
            <span className="text-[#0c0d00] text-2xl font-bold ">
              {completedStations}
            </span>
            <span className="text-[#767676] text-xs font-medium ">
              / {totalStations}
            </span>
          </div>
        </div>
      </div>
      <CircularProgress percentage={percentage} />
    </div>
  );
};

export default CompletedStation;

const CircularProgress = ({ percentage }) => {
  const radius = 20; // Radius of the circle
  const strokeWidth = 4; // Stroke width
  const circumference = 2 * Math.PI * radius; // Circumference of the circle
  const offset = circumference - (percentage / 100) * circumference; // Offset to control fill

  return (
    <div className="relative w-12 h-12 flex items-center justify-center">
      <svg width="48" height="48" viewBox="0 0 48 48">
        {/* Background Circle */}
        <circle
          cx="24"
          cy="24"
          r={radius}
          fill="transparent"
          stroke="#f6f6f6"
          strokeWidth={strokeWidth}
        />
        {/* Progress Circle */}
        <circle
          cx="24"
          cy="24"
          r={radius}
          fill="transparent"
          stroke="#0627ee"
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          transform="rotate(-90 24 24)"
        />
      </svg>
      {/* Percentage Text */}
      <span className="absolute text-[#0c0d00] text-xs font-bold">
        {percentage}%
      </span>
    </div>
  );
};
