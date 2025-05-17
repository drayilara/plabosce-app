"use client";

import PastAttempts from "@/components/stations/pastAttempts/PastAttempts";
import { useRouter, useParams } from "next/navigation";
import { useState, useEffect } from "react";
import {getCompletedSessionsForStation} from "@/lib/db/prod";
import { useAuth } from "@/context/AuthContext";
import transformSessionsToAttempts from "@/lib/transformSessionsToAttempts";
import transformSessionsToChartData from "@/lib/transformSessionsToChartData";

const page = () => {
  const [mode, setMode] = useState("week");
  const [response, setResponse] = useState([]);
  const [attempts, setAttempts] = useState([]);
  const [chartData, setChartData] = useState([]);
  const router = useRouter();
  const {user} = useAuth();
  const {station} = useParams();

  useEffect(() => {
    const getAttempts = async () => {
      if (user && station) {
        const response = await getCompletedSessionsForStation(user.id, station);
        setResponse(response);
        const chartData = transformSessionsToChartData(response, mode);
        const formatted = transformSessionsToAttempts(response);
        setAttempts(formatted);
        setChartData(chartData);
      }
    };

    getAttempts();
  }, [user, station]);

  useEffect(() => {
    const chartData = transformSessionsToChartData(response, mode);
    setChartData(chartData);
  }, [mode]);



  const handleNavigateBack = () => {
    router.back();
  };
  const handleNavigateToResult = (session) => {
    router.push(`/results/${session}`);
  };
  return (
    <PastAttempts
      attempts={attempts}
      chartData={chartData}
      mode={mode}
      setMode={setMode}
      handleNavigateBack={handleNavigateBack}
      handleNavigateToResult={handleNavigateToResult}
    />
  );
};

export default page;
