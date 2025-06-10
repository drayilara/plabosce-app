"use client";
import { Suspense } from "react";
import { useRouter, useParams, useSearchParams } from "next/navigation";
import { useState, useEffect } from "react";
import { AnimatePresence } from "framer-motion";
import Result from "@/components/stations/results/Result";
import PerfomanceDetails from "@/components/stations/results/PerfomanceDetails";
import {
  getInitialResultPayload, 
  updateResult, 
  getStationById, 
  fetchIpsPerformance, 
  fetchDataGPerformance, 
  fetchMgtPerformance 
} from "@/lib/db/prod";
import {transformPrimaryFetch} from "@/lib/transformResult";
import { toast } from "react-hot-toast";
import FullPageLoading from "@/components/shared/FullPageLoading";
import Button from "@/components/shared/Button";
import Knowledge from "@/components/stations/results/Knowledge";


type PerfSection = {
  strength: string[];
  weakness: string[];
  recommendation: string[];
  score: string;
};

const PageContent = () => {
  const [resultDisplay, setResultDisplay] = useState("result");
  const [text, setText] = useState("");
  const [showPerformance, setShowPerformance] = useState(true);
  const [performanceObject, setPerformanceObject] = useState(null);
  const [detailHeading, setDetailHeading] = useState("");
  const [data, setData] = useState(null);
  const [secondaryData, setSecondaryData] = useState(null);
  const [knowledge, setKnowledge] = useState(null);
  const { id } = useParams();
  const searchParams = useSearchParams();
  const isMockStation = searchParams.get("isMockStation");
  const station = searchParams.get("station");
  const mock = isMockStation && searchParams.get("mock");
  const sessionTable =
    isMockStation === "true" ? "mock_sessions" : "completed_sessions";
  
  const [ipsPerformance, setIpsPerformance] = useState<PerfSection>({
    strength: [],
    weakness: [],
    recommendation: [],
    score: '0',
  });

  const [dataGPerformance, setDataGPerformance] = useState<PerfSection>({
    strength: [],
    weakness: [],
    recommendation: [],
    score: '0',
  });

  const [mgtPerformance, setMgtPerformance] = useState<PerfSection>({
    strength: [],
    weakness: [],
    recommendation: [],
    score: '0',
  });
  


  useEffect(() => {
    const mapData = async () => {
      const result = await getInitialResultPayload(id, sessionTable);
      const transformedPrimaryData = transformPrimaryFetch(result);
      console.log("transformedData: ", transformedPrimaryData);
      setData(transformedPrimaryData);
      setText(transformedPrimaryData?.text);
    };

    if (id) {
      mapData();
    }
  }, [id]);

  console.log("station: ", station);

  useEffect(() => {
    if (!station) return;
    (async () => {
      try {
        const { relevantKnowledge } = await getStationById(station);
        console.log("relevantKnowledge: ", relevantKnowledge);
        setKnowledge(relevantKnowledge);
      } catch (err) {
        console.error("Failed to fetch station:", err);
      }
    })();
  }, [station]);

  const handleUpdateText = async () => {
    await updateResult(id, text, sessionTable);
    toast.success("Note updated");
  };

  const router = useRouter();

  const togglePerfomance = () => {
    setShowPerformance((prev) => !prev);
  };

  const navigateToSpecificModule = () => {
    if(mock) {
      router.push(`/mocks/result/${mock}`);
      return;
    }
    router.push(`/modules/${data.moduleId}`);
  };

  const navigateToStation = () => {
    router.push(`/modules/${data.moduleId}/${data.stationId}`);
  };

  
/* ---- 1. Interpersonal Skills -------------------------------- */
const handleInterPersonal = async () => {
  try {
    const ips = await fetchIpsPerformance(id);

    setPerformanceObject(ips);             // the data for the panel
    setDetailHeading('Interpersonal skills');
    setResultDisplay('performance');
  } catch (err) {
    console.error('IPS fetch failed:', err);
    // toast.error('Unable to load IPS performance');   // optional UI feedback
  }
};

/* ---- 2. Data Gathering -------------------------------------- */
const handleDataGathering = async () => {
  try {
    const dataG = await fetchDataGPerformance(id);

    setPerformanceObject(dataG);
    setDetailHeading('Data gathering');
    setResultDisplay('performance');
  } catch (err) {
    console.error('Data-G fetch failed:', err);
  }
};

/* ---- 3. Management ----------------------------------------- */
const handleManagement = async () => {
  try {
    const mgt = await fetchMgtPerformance(id);

    setPerformanceObject(mgt);
    setDetailHeading('Management');
    setResultDisplay('performance');
  } catch (err) {
    console.error('MGT fetch failed:', err);
  }
};

  const handleShowKnowledge = () => {
    setResultDisplay("knowledge");
  }

  if (!data) {
    return <FullPageLoading text="We are getting some information..." />;
  }

  return (
    <>
      {resultDisplay === "result" && (
        <Result
          performanceFeedBack={data?.performanceFeedBack}
          knowledge={knowledge}
          handleShowKnowledge={handleShowKnowledge}
          score={data?.score}
          station={data?.station}
          module={data?.module}
          navigateToSpecificModule={navigateToSpecificModule}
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

      <AnimatePresence>
        {resultDisplay === "knowledge" && (
          <Knowledge
            knowledge={knowledge}
            resultDisplay={resultDisplay}
            handleClose={() => setResultDisplay("result")}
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
