"use client";
import { Suspense } from "react";
import { useRouter, useParams, useSearchParams } from "next/navigation";
import { useState, useEffect } from "react";
import { AnimatePresence } from "framer-motion";
import Result from "@/components/stations/results/Result";
import PerfomanceDetails from "@/components/stations/results/PerfomanceDetails";
import { getResult, updateResult } from "@/lib/db/prod";
import transformCompletedSession from "@/lib/transformResult";
import { toast } from "react-hot-toast";
import FullPageLoading from "@/components/shared/FullPageLoading";

const PageContent = () => {
  const [resultDisplay, setResultDisplay] = useState("result");
  const [text, setText] = useState("");
  const [showPerformance, setShowPerformance] = useState(true);
  const [performanceObject, setPerformanceObject] = useState(null);
  const [detailHeading, setDetailHeading] = useState("");
  const [data, setData] = useState(null);
  const { id } = useParams();
  const searchParams = useSearchParams();
  const isMockStation = searchParams.get("isMockStation");
  const sessionTable =
    isMockStation === "true" ? "mock_sessions" : "completed_sessions";

  useEffect(() => {
    const mapData = async () => {
      const result = await getResult(id, sessionTable);
      const transformedData = transformCompletedSession(result);
      console.log("transformedData: ", transformedData);
      setData(transformedData);
      setText(transformedData?.text);
    };

    if (id) {
      mapData();
    }
  }, [id]);

  const handleUpdateText = async () => {
    await updateResult(id, text, sessionTable);
    toast.success("Note updated");
  };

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
    console.log("data: ", data.performanceDetails);
    console.log("ips", data?.performanceDetails.ips);
    setResultDisplay("performance");
    setDetailHeading("Interpersonal skills");
    setPerformanceObject(data?.performanceDetails.ips);
  };

  const handleDataGathering = () => {
    setResultDisplay("performance");
    setDetailHeading("Data gathering");
    setPerformanceObject(data?.performanceDetails.data_g);
  };

  const handleManagement = () => {
    setResultDisplay("performance");
    setDetailHeading("Management");
    setPerformanceObject(data?.performanceDetails.mgt);
  };

  console.log("data: ", data);

  if (!data) {
    return <FullPageLoading text="We are getting some information..." />;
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
          handleUpdateText={handleUpdateText}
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

export default function Page() {
  return (
    <Suspense fallback={<div>Loading search params...</div>}>
      <PageContent />
    </Suspense>
  );
}
