import Check from "@/components/icons/Check";
import _ from "lodash";

const PastAttemptsCard = ({ station, handleNavigate }) => {
  const colorSchemes = {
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
    colorSchemes[station.grade.toLowerCase()];

  return (
        <button
            onClick={handleNavigate}
            className="group w-full min-h-[69px] mt-2 px-4 py-3.5 bg-white rounded-2xl justify-between items-center flex cursor-pointer transition-colors duration-150 hover:bg-gray-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2"
        >
            {/* Left Section: Score and Date */}
            <div className="flex items-center gap-2.5">
                <Check stroke="#0627EE" />
                <div className="flex items-center gap-1.5 text-gray-500 text-xs font-medium">
                    <div>
                        <span className="text-black leading-none text-xl">{station.score}</span>
                        <span className="text-[10px] leading-[14px]">/12</span>
                    </div>
                    <div className="w-1 h-1 bg-gray-400 rounded-full" />
                    <span className="leading-none">{station.date}</span>
                </div>
            </div>

            {/* Right Section: Grade and Details CTA */}
            <div className="flex items-center">
                {/* Grade Pill */}
                <div className={`h-[21px] px-2 py-0.5 ${colorScheme.background} rounded-md border ${colorScheme.border} flex items-center`}>
                    <div className={`text-center ${colorScheme.text} text-xs font-medium leading-none`}>
                        {_.capitalize(station.grade)}
                    </div>
                </div>

                {/* Vertical Divider */}
                <div className="h-5 w-px bg-gray-200 mx-3"></div>

                {/* Details Call to Action */}
                <div className="flex items-center gap-1 text-gray-500 group-hover:text-blue-600 transition-colors duration-150">
                    <span className="text-xs font-semibold leading-none hidden sm:inline">
                        View
                    </span>
                    <div className="transition-transform duration-200 ease-in-out group-hover:translate-x-1">
                        <RightArrow />
                    </div>
                </div>
            </div>
        </button>
    );
};

export default PastAttemptsCard;

const RightArrow = () => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="text-gray-400 group-hover:text-blue-600 transition-colors"
  >
    <path
      d="M9 18L15 12L9 6"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);
