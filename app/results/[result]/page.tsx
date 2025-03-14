"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

import { AnimatePresence } from "framer-motion";

import Result from "@/components/stations/results/Result";
import PerfomanceDetails from "@/components/stations/results/PerfomanceDetails";

const Page = () => {
  const [resultDisplay, setResultDisplay] = useState("result");
  const [text, setText] = useState("");
  const [showPerformance, setShowPerformance] = useState(true);
  const [performanceObject, setPerformanceObject] = useState(null);
  const performanceDetails = {
    strength: ["Excellent patient rapport", "Clear communication style"],
    weakness: ["Clear communication style"],
    areaOfImprovement: ["Clear communication style"],
  };
  const router = useRouter();
  const togglePerfomance = () => {
    setShowPerformance((prev) => !prev);
  };
  const performanceFeedBack = {
    interpersonalSkills: {
      score: "1",
    },
    dataGathering: {
      score: "3",
    },
    management: {
      score: "1",
    },
    timetaken: {
      time: "01:15",
    },
  };
  const station = "Pericard";
  const module = "Cardiology";
  const score = "7";

  const navigateToModules = () => {
    router.push("/modules");
  };
  const handleInterPersonal = () => {
    setResultDisplay("performance");
    setPerformanceObject(performanceDetails);
  };
  const handleDataGathering = () => {
    setResultDisplay("performance");
    setPerformanceObject(performanceDetails);
  };
  const handleManagement = () => {
    setResultDisplay("performance");
    setPerformanceObject(performanceDetails);
  };
  return (
    <>
      {resultDisplay === "result" && (
        <Result
          performanceFeedBack={performanceFeedBack}
          score={score}
          station={station}
          module={module}
          navigateToModules={navigateToModules}
          text={text}
          setText={setText}
          showPerformance={showPerformance}
          togglePerfomance={togglePerfomance}
          navigateToStation={() => {}} //try again btn
          handleInterPersonal={handleInterPersonal} // should also pass the details for perfomance
          handleDataGathering={handleDataGathering}
          handleManagement={handleManagement}
        />
      )}
      <AnimatePresence>
        {resultDisplay === "performance" && (
          <PerfomanceDetails
            resultDisplay={resultDisplay}
            displayResult={() => setResultDisplay("result")}
            performanceObject={performanceObject}
          />
        )}
      </AnimatePresence>
    </>
  );
};

export default Page;
