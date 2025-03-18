import { MockFlagIcon } from "../icons/FlagIcon";

const StationProgressBar = ({ currentStation, totalStations }) => {
  // Calculate progress percentage
  const progressWidth = (currentStation / totalStations) * 100;

  return (
    <div className="relative">
      <div className="absolute right-[-10px] top-[-2px] z-10">
        <MockFlagIcon />
      </div>
      <div className="w-[195px] h-5 relative bg-[#f6f6f6] rounded-[100px] overflow-hidden">
        {/* Blue progress bar */}
        <div
          className="h-5 left-0 top-0 absolute bg-[#0627ee] rounded-tl-[77.78px] rounded-bl-[77.78px] overflow-hidden"
          style={{ width: `${progressWidth}%` }} // Dynamically update width
        >
          <div
            className=" h-[5px] left-[6px] top-[4px] absolute bg-white/20 rounded-[100px]"
            style={{ width: `${progressWidth}%` }}
          />
        </div>

        {/* Station count display */}
        <div className="left-[50%] top-[-15%] absolute transform -translate-x-1/2 text-center">
          <span
            className={` ${
              currentStation >= 8 ? "text-white" : "text-[#0c0d00]"
            } text-sm font-medium leading-tight`}
          >
            {currentStation}/
          </span>
          <span
            className={` ${
              currentStation >= 9 ? "text-white" : "text-[#767676]"
            } text-xs font-medium leading-none`}
          >
            {totalStations}
          </span>
        </div>
      </div>
    </div>
  );
};

export default StationProgressBar;
