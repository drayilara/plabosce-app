import { Shuffle } from "lucide-react";

const Random = ({onClick, module = "All Modules" }) => {
  return (
    <div
      className="h-[150px] p-4 bg-white rounded-3xl flex-col justify-between items-center flex cursor-pointer"
      onClick={onClick}
    >
       {/* Icon container with background */}
      <div className="w-12 h-12 bg-blue-50 rounded-2xl flex items-center justify-center group-hover:bg-blue-100 transition-colors duration-200">
        <Shuffle size={24} className="text-blue-600" />
      </div>

      <div className="self-stretch h-[39px] flex-col justify-center items-center gap-0.5 flex">
        <span className="text-center text-[#0c0d00] text-sm font-medium  leading-tight capitalize">
         RANDOM STATION
        </span>
      </div>

 
        <div className="h-[17px] justify-center items-center gap-1.5 flex">
         <div className="flex items-center gap-1.5 text-blue-600">
          <div className="w-4 h-4 flex items-center justify-center">
            <svg width="12" height="10" viewBox="0 0 12 10" fill="none">
              <path d="M1 5L4.5 8.5L11 1.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <span className="text-xs font-medium">
            {module}
          </span>
        </div>
        </div>
    </div>
  );
};

export default Random;
