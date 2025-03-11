import Check from "@/components/icons/Check";
import _ from "lodash";

const PastAttemptsCard = ({ station, handleNavigate }) => {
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

  const colorScheme =
    colorSchemes[station.grade.toLowerCase()] || colorSchemes["not attempted"];

  return (
    <div
      onClick={handleNavigate}
      className="w-full h-[69px] px-4 py-3.5 bg-white rounded-2xl justify-between items-center flex cursor-pointer"
    >
      <div className=" items-center gap-2.5 flex">
        <div className="flex-col justify-center items-start gap-1 flex">
          <span className="text-[#0c0d00] text-sm font-medium  leading-tight capitalize">
            {station.name}
          </span>
          <div className="flex  items-center gap-1">
            <Check stroke="#0627EE" />
            <div className="flex  items-center gap-1.5 text-[#767676] text-xs font-medium">
              <div className="">
                <span className="text-[#0c0d00]   leading-none">
                  {station.score}
                </span>
                <span className=" text-[10px]  leading-[14px]">/12</span>
              </div>
              <div className="w-[3px] h-[3px] bg-[#767676] rounded-full" />
              <span className="    leading-none">{station.date}</span>
            </div>
          </div>
        </div>
      </div>
      <div
        className={`h-[21px] px-1 py-0.5 ${colorScheme.background} rounded-md border ${colorScheme.border} justify-center items-center gap-2.5 flex`}
      >
        <div
          className={`text-center ${colorScheme.text} text-xs font-medium  leading-none`}
        >
          {_.capitalize(station.grade)}
        </div>
      </div>
    </div>
  );
};

export default PastAttemptsCard;
