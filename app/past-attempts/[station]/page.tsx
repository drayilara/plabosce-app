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




  const weekChartData = [
    { date: "1d ago", score: 5 },
    { date: "2d ago", score: 6 },
    { date: "3d ago", score: 7 },
    { date: "4d ago", score: 8 },
    { date: "5d ago", score: 11 },
    { date: "6d ago", score: 10 },
    { date: "Today", score: 6 },
  ];

  const monthChartData = [
    { date: "1 month ago", score: 5 },
    { date: "2 month ago", score: 6 },
    { date: "3 month ago", score: 7 },
    { date: "4 month ago", score: 8 },
    { date: "5 month ago", score: 11 },
    { date: "6 month ago", score: 10 },
    { date: "7 month ago", score: 6 },
  ];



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
