import ClockIcon from "../icons/ClockIcon";
import RightArrow from "../icons/RightArrow";
import _, {capitalize} from "lodash"
import { useRouter } from "next/navigation";
import {useState} from "react";

const ModuleStationCard = ({ station, moduleId, isDiagnosisVisible, onToggleDiagnosis }) => {
  const colorSchemes = {
    "not attempted": { background: "bg-neutral-100", border: "border-neutral-200", text: "text-neutral-600" },
    good: { background: "bg-[#f0faff]", border: "border-[#0095a8]/20", text: "text-[#0095a8]" },
    "needs work": { background: "bg-[#fdf7f7]", border: "border-[#e23a5d]/20", text: "text-[#e23a5d]" },
    average: { background: "bg-[#faf9fe]", border: "border-[#563cd3]/20", text: "text-[#563cd3]" },
    excellent: { background: "bg-[#f1fcf1]", border: "border-[#00aa4b]/20", text: "text-[#00aa4b]" },
  };

  const router = useRouter();
  const colorScheme = station.attempted ? colorSchemes[station.grade.toLowerCase()] : colorSchemes["not attempted"];

  const handleToggle = (e) => {
    e.stopPropagation();
    onToggleDiagnosis();
  };

  return (
    // This new relative wrapper allows for absolute positioning of the diagnosis
    <div className="relative">
      {/* The diagnosis block, positioned above the card */}
      <div className={`transition-all duration-300 ease-in-out overflow-hidden ${isDiagnosisVisible ? 'max-h-20 opacity-100 mb-2' : 'max-h-0 opacity-0'}`}>
         {isDiagnosisVisible && (
            <div className="p-3 bg-indigo-50 border border-indigo-200 rounded-lg text-center">
              <span className="text-sm font-semibold text-indigo-800">{station.diagnosis}</span>
            </div>
         )}
      </div>

      {/* Original Card component */}
      <div onClick={() => router.push(`/modules/${moduleId}/${station.id}`)} className="w-full min-h-[69px] px-4 py-3.5 bg-white rounded-2xl relative cursor-pointer shadow-sm hover:shadow-md transition-shadow">
        <div className="flex-col justify-center items-start gap-0.5 flex">
          <span className="text-gray-800 text-sm font-medium leading-tight">
            {station.name}
          </span>
          
          <div className="flex items-center justify-between w-full mt-2 space-x-4">
            {/* Left side: Past attempts button (conditionally rendered) */}
            <div className="flex-shrink-0">
              {station.attempted && (
                <button 
                  onClick={(e) => {
                    e.stopPropagation();
                    router.push(`/past-attempts/${station.id}`);
                  }}
                  className="justify-start items-center flex group"
                >
                  <div className="justify-start items-center gap-1 flex">
                    <ClockIcon />
                    <span className="text-gray-500 group-hover:text-gray-800 text-xs font-medium leading-none transition-colors">
                      Past attempts
                    </span>
                  </div>
                  <RightArrow />
                </button>
              )}
            </div>

            {/* Right side: Toggler and Status Badge */}
            <div className="flex items-center gap-4 flex-shrink-0">
              <DiagnosisToggler isVisible={isDiagnosisVisible} onToggle={handleToggle} />
              <div
                className={`h-[21px] px-2 py-0.5 ${colorScheme.background} rounded-md border ${colorScheme.border} justify-center items-center flex`}
              >
                <div className={`text-center ${colorScheme.text} text-xs font-semibold leading-none`}>
                  {station.attempted ? capitalize(station.grade) : "Not attempted"}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};


export default ModuleStationCard;


function DiagnosisToggler({ isVisible, onToggle }) {
  return (
    <div onClick={onToggle} className="cursor-pointer">
      <h3 className="text-blue-600 hover:text-blue-800 text-xs font-medium leading-none transition-colors">
        {isVisible ? "Hide Diagnosis" : "Show Diagnosis"}
      </h3>
    </div>
  );
}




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
