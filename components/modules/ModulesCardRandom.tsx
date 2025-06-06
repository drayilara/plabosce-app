import { Shuffle, HelpCircle, Info } from "lucide-react";
import { useState } from "react";

const Random = ({ onClick, module = "All Modules" }) => {
  const [showTooltip, setShowTooltip] = useState(false);

  return (
    <div className="h-[150px] p-4 bg-white rounded-3xl flex-col justify-between items-center flex cursor-pointer relative">
      <div className="w-12 h-12 bg-blue-50 rounded-2xl flex items-center justify-center group-hover:bg-blue-100 transition-colors duration-200">
        <Shuffle size={24} className="text-blue-600" />
      </div>

      <div className="self-stretch h-[39px] flex-col justify-center items-center gap-0.5 flex">
        <div className="flex items-center gap-2 relative">
          <span className="text-center text-[#0c0d00] text-sm font-medium leading-tight capitalize">
            RANDOM STATION
          </span>
          <div
            className="w-4 h-4 flex items-center justify-center cursor-help z-10 relative"
            onClick={(e) => {
              e.stopPropagation();
              setShowTooltip(!showTooltip);
            }}
          >
            <div className="w-3 h-3 rounded-full bg-gray-400 hover:bg-blue-600 transition-colors flex items-center justify-center">
              <span className="text-white text-xs font-bold">?</span>
            </div>
          </div>

          {/* Tooltip */}
          {showTooltip && (
            <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 w-48 p-3 bg-white border border-gray-200 rounded-lg shadow-lg text-xs text-gray-700 z-20">
              <div className="font-medium mb-1">Random Station</div>
              <div>
                Randomly selects a station from all available stations without revealing its topic or diagnosis until you finish—perfect for a blind readiness challenge.
              </div>
              <div className="absolute top-full left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-2 h-2 bg-white border-r border-b border-gray-200 rotate-45"></div>
            </div>
          )}
        </div>
      </div>

      <div
        className="h-[17px] justify-center items-center gap-1.5 flex"
        onClick={onClick}
      >
        <div className="flex items-center gap-1.5 text-blue-600">
          <div className="w-4 h-4 flex items-center justify-center">
            <svg width="12" height="10" viewBox="0 0 12 10" fill="none">
              <path
                d="M1 5L4.5 8.5L11 1.5"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          <span className="text-xs font-medium">{module}</span>
        </div>
      </div>
    </div>
  );
};

export default Random;
