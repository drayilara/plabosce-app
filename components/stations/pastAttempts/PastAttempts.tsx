import PreviousIcon from "@/components/icons/PreviousIcon";
import PastAttemptsCard from "./PastAttemptsCard";
import PerformanceChart from "./Chart";
import ChartToggle from "./ChartToggle";

const PastAttempts = ({
  handleNavigateBack,
  attempts,
  chartData,
  handleNavigateToResult,
}) => {
  console.log("attempts: ", attempts)

  
  return (
    <div className="  bg-[#f6f6f6]  min-h-svh">
      <div className="w-full bg-white p-6">
        <nav className="w-full mb-6   justify-between items-center flex max-w-[700px] mx-auto">
          <div onClick={handleNavigateBack} className="cursor-pointer">
            <PreviousIcon />
          </div>

          <h3 className="text-center text-[#0c0d00] text-lg font-bold">
            Past attempts
          </h3>

          <div className="w-9 h-9 "></div>
        </nav>

        <div className="flex flex-col justify-start items-start gap-1.5 max-w-[700px] mx-auto">

          <DiagnosisToggler name={attempts[0]?.name}/>

          <span className="text-[#767676] text-xs font-medium leading-none">
            Showing all history available for this station.
          </span>
        </div>
        {/*charts */}
        <div className="mt-6 max-w-[700px] mx-auto">
            <PerformanceChart data={chartData} />
        </div>
      </div>

      <div className="max-lg:px-6 pb-6 mt-4 max-w-[700px] mx-auto">
        {attempts.map((attempt, index) => (
          <PastAttemptsCard
            key={attempt.session}
            station={attempt}
            handleNavigate={() => handleNavigateToResult(attempt.session)}
          />
        ))}
      </div>
    </div>
  );
};

export default PastAttempts;

import { useState } from "react";


function DiagnosisToggler({name}) {
  const [showDiagnosis, setShowDiagnosis] = useState(false);

  const handleToggle = () => {
    setShowDiagnosis(true);
  };

  return (
    <div className="max-w-2xl mb-2">
      {!showDiagnosis ? (
        <h3 
          className="text-[#0c0d00] text-[26px] font-bold cursor-pointer hover:text-blue-600 transition-colors duration-200 border-b-2 border-dashed border-gray-300 hover:border-blue-400 pb-2 select-none"
          onClick={handleToggle}
        >
          Show diagnosis
        </h3>
      ) : (
        <h3 className="text-[#0c0d00] text-[26px] font-bold">
          {name}
        </h3>
      )}
    </div>
  );
}