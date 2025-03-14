"use client";
import PastAttempts from "@/components/stations/pastAttempts/PastAttempts";
import { useRouter } from "next/navigation";
import { useState } from "react";

const page = () => {
  const [toggleChart, setToggleChart] = useState("week");
  const router = useRouter();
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
  const handleNavigateToResult = () => {
    router.push(`/results/${1}`);
  };
  return (
    <PastAttempts
      weekChartData={weekChartData}
      monthChartData={monthChartData}
      toggleChart={toggleChart}
      setToggleChart={setToggleChart}
      handleNavigateBack={handleNavigateBack}
      handleNavigateToResult={handleNavigateToResult}
    />
  );
};

export default page;
