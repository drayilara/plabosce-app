import ClockIcon from "../icons/ClockIcon";
import RightArrow from "../icons/RightArrow";
import _ from "lodash"
import { useRouter } from "next/navigation";

const ModuleStationCard = ({ station, moduleId }) => {
  const colorSchemes = {
    "not attempted": {
      background: "bg-neutral-50",
      border: "border-[#eeeeee]",
      text: "text-[#767676]",
    },
    good: {
      background: "bg-[#f0faff]", 
      border: "border-[#0095a8]/5",
      text: "text-[#0095a8]", 
    },
    "needs work": {
      background: "bg-[#fdf7f7]",
      border: "border-[#e23a5d]/5",
      text: "text-[#e23a5d]",
    },
    average: {
      background: "bg-[#faf9fe]",
      border: "border-[#563cd3]/5",
      text: "text-[#563cd3]",
    },
    excellent: {
      background: "bg-[#f1fcf1]",
      border: "border-[#00aa4b]/5",
      text: "text-[#00aa4b]",
    },
  };

  const colorScheme = station.attempted ? colorSchemes[station.grade.toLowerCase()] : colorSchemes["not attempted"];
  
  const router = useRouter();

  console.log(station)

  return (
    <div onClick={() => router.push(`/modules/${moduleId}/${station.id}`)} className="w-full h-[69px] px-4 py-3.5 bg-white rounded-2xl justify-between items-center flex cursor-pointer">
      <div className="justify-start items-center gap-2.5 flex">
        {/* <StationIcon /> */}
        <div className="flex-col justify-center items-start gap-0.5 flex">
          <span className="text-[#0c0d00] text-sm font-medium  leading-tight capitalize">
            {_.truncate(station.name, { 
              length: 25,
              omission: "..."
            })}
          </span>
          {station.attempted && (
            <button 
            onClick={(e) => {
            e.stopPropagation();
            router.push(`/past-attempts/${station.id}`);
          }}
          className="justify-start items-center flex"
            >
              <div className="justify-start items-center gap-1 flex">
                <ClockIcon />
                <span className="text-[#767676] text-xs font-medium  leading-none">
                  Past attempts
                </span>
              </div>
              <RightArrow />
            </button>
        )}
        </div>
      </div>
      <div
        className={`h-[21px] px-1 py-0.5 ${colorScheme.background} rounded-md border ${colorScheme.border} justify-center items-center gap-2.5 flex`}
      >
        <div
          className={`text-center ${colorScheme.text} text-xs font-medium  leading-none`}
        >
          {station.attempted ? _.capitalize(station.grade) : "Not attempted"}
        </div>
      </div>
    </div>
  );
};

export default ModuleStationCard;

const StationIcon = () => {
  return (
    <div data-svg-wrapper className="relative">
      <svg
        width="40"
        height="41"
        viewBox="0 0 40 41"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <rect width="32" height="32" rx="16" fill="#F6F6F6" />
        <rect
          x="16.75"
          y="17.75"
          width="22.5"
          height="22.5"
          rx="11.25"
          fill="#F6F6F6"
        />
        <rect
          x="16.75"
          y="17.75"
          width="22.5"
          height="22.5"
          rx="11.25"
          stroke="white"
          strokeWidth="1.5"
        />
      </svg>
    </div>
  );
};
