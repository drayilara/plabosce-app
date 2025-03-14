import PreviousIcon from "@/components/icons/PreviousIcon";
import PastAttemptsCard from "./PastAttemptsCard";
import PerformanceChart from "./Chart";
import ChartToggle from "./ChartToggle";
import { useState } from "react";

const PastAttempts = ({
  handleNavigateBack,
  attempts = [
    {
      name: "Pericard",
      score: "6",
      grade: "needs work",
      date: "Today",
    },
  ],
  weekChartData,
  monthChartData,
  toggleChart,
  setToggleChart,
  handleNavigateToResult,
}) => {
  return (
    <div className="  bg-[#f6f6f6]  min-h-svh">
      <div className="w-full bg-white p-6">
        <nav className="w-full mb-6   justify-between items-center flex max-w-5xl mx-auto">
          <div onClick={handleNavigateBack} className="cursor-pointer">
            <PreviousIcon />
          </div>

          <h3 className="text-center text-[#0c0d00] text-lg font-bold">
            Past attempts
          </h3>

          <div className="w-9 h-9 "></div>
        </nav>

        <div className="flex flex-col justify-start items-start gap-1.5 max-w-5xl mx-auto">
          <h3 className="text-[#0c0d00] text-[26px] font-bold ">
            {attempts[0].name}
          </h3>
          <span className="text-[#767676] text-xs font-medium leading-none">
            Showing all history available for this station.
          </span>
        </div>
        {/*charts */}
        <div className="mt-6 max-w-5xl mx-auto">
          {toggleChart === "week" && <PerformanceChart data={weekChartData} />}
          {toggleChart === "month" && (
            <PerformanceChart data={monthChartData} />
          )}
          <ChartToggle active={toggleChart} setActive={setToggleChart} />
        </div>
      </div>

      <div className="max-lg:px-6 pb-6 mt-4 max-w-5xl mx-auto">
        {attempts.map((attempt, index) => (
          <PastAttemptsCard
            key={index}
            station={attempt}
            handleNavigate={handleNavigateToResult}
          />
        ))}
      </div>
    </div>
  );
};

export default PastAttempts;
