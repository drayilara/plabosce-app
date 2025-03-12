"use client";
import MockResults from "@/components/mock/MockResults";
import { useRouter } from "next/navigation";
import { useState } from "react";

const page = () => {
  const [showPerformance, setShowPerformance] = useState(true);
  const router = useRouter();
  const results = [
    {
      id: "1",
      station: "Arrythmia",
      score: "11",
      grade: "pass",
    },
    {
      id: "2",
      station: "Pericard",
      score: "5",
      grade: "fail",
    },
    {
      id: "3",
      station: "ACS",
      score: "10",
      grade: "pass",
    },
  ];

  const navigateToResult = (id) => {
    router.push(`/results/${id}`);
  };
  return (
    <MockResults
      togglePerfomance={() => setShowPerformance((prev) => !prev)}
      showPerformance={showPerformance}
      navigateToMock={() => router.push("/mocks")}
      navigateToResult={navigateToResult}
      results={results}
    />
  );
};

export default page;
