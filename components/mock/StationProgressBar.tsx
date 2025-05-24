import { MockFlagIcon } from "../icons/FlagIcon";

const StationProgressBar = ({ currentStation, totalStations }) => {
  // Calculate progress percentage
  const progressWidth = (currentStation / totalStations) * 100;

  return (
    <div className="relative">
      <div className="absolute right-[-10px] top-[-2px] z-10">
        <MockFlagIcon />
      </div>

      <div className="w-[195px] h-5 relative bg-[#f6f6f6] rounded-full overflow-hidden">
        {/* Blue progress bar */}
        <div
          className="h-full absolute left-0 top-0 bg-[#0627ee] rounded-l-full"
          style={{ width: `${progressWidth}%` }}
        >
          <div
            className="h-[5px] absolute left-[6px] top-[4px] bg-white/20 rounded-full"
            style={{ width: `${progressWidth}%` }}
          />
        </div>

        {/* Station count display */}
        <div className="absolute left-1/2 top-[-15%] transform -translate-x-1/2 text-center">
          <span
            className="text-sm font-medium leading-tight text-white"
            style={{
              // a thin dark outline so the white text is always legible
              textShadow: "0 0 2px rgba(0,0,0,0.8), 0 0 4px rgba(0,0,0,0.6)",
            }}
          >
            {currentStation}/
          </span>
          <span
            className="text-xs font-medium leading-none text-white"
            style={{
              textShadow: "0 0 2px rgba(0,0,0,0.8), 0 0 4px rgba(0,0,0,0.6)",
            }}
          >
            {totalStations}
          </span>
        </div>
      </div>
    </div>
  );
};

export default StationProgressBar;
