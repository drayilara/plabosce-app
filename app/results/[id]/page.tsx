"use client";

import { useRouter, useParams } from "next/navigation";
import { useState, useEffect } from "react";
import { AnimatePresence } from "framer-motion";
import Result from "@/components/stations/results/Result";
import PerfomanceDetails from "@/components/stations/results/PerfomanceDetails";
import {getResult, updateResult} from "@/lib/db/prod";
import transformCompletedSession from "@/lib/transformResult";


const Page = () => {
  const [resultDisplay, setResultDisplay] = useState("result");
  const [text, setText] = useState("");
  const [showPerformance, setShowPerformance] = useState(true);
  const [performanceObject, setPerformanceObject] = useState(null);
  const [detailHeading, setDetailHeading] = useState("");
  const [data, setData] = useState(null);
  const {id} = useParams();


  useEffect(() => {
    const mapData = async () => {
      const result = await getResult(id);
      const transformedData = transformCompletedSession(result)
      console.log("transformedData: ", transformedData);
      setData(transformedData);
      setText(transformedData?.text);
    }

    if(id) {
      mapData();
    }
  }, [id])

  useEffect(() => {
   const handler = setTimeout(async () => {
      if (!id) return;
      await updateResult(id, text);
    }, 100);

    return () => clearTimeout(handler);
}, [text, id]);


  const router = useRouter();

  const togglePerfomance = () => {
    setShowPerformance((prev) => !prev);
  };


  const navigateToModules = () => {
    
    router.push(`/modules/${data.moduleId}`);
  };


  const navigateToStation = () => {
    router.push(`/modules/${data.moduleId}/${data.stationId}`);
  };

  const handleInterPersonal = () => {
    console.log("data: ", data.performanceDetails)
    console.log("ips", data?.performanceDetails.ips);
    setResultDisplay("performance");
    setDetailHeading("Interpersonal skills")
    setPerformanceObject(data?.performanceDetails.ips);
  };


  const handleDataGathering = () => {
    setResultDisplay("performance");
    setDetailHeading("Data gathering")
    setPerformanceObject(data?.performanceDetails.data_g);
  };

  const handleManagement = () => {
    setResultDisplay("performance");
    setDetailHeading("Management")
    setPerformanceObject(data?.performanceDetails.mgt);
  };
  
  if(!data) {
    return <div>Loading...</div>
  }

  return (
    <>
      {resultDisplay === "result" && (
        <Result
          performanceFeedBack={data?.performanceFeedBack}
          score={data?.score}
          station={data?.station}
          module={data?.module}
          navigateToModules={navigateToModules}
          text={text}
          setText={setText}
          showPerformance={showPerformance}
          togglePerfomance={togglePerfomance}
          navigateToStation={navigateToStation}
          handleInterPersonal={handleInterPersonal}
          handleDataGathering={handleDataGathering}
          handleManagement={handleManagement}
        />
      )}
      <AnimatePresence>
        {resultDisplay === "performance" && (
          <PerfomanceDetails
            resultDisplay={resultDisplay}
            detailHeading={detailHeading}
            displayResult={() => setResultDisplay("result")}
            performanceObject={performanceObject}
          />
        )}
      </AnimatePresence>
    </>
  );
};

export default Page;
