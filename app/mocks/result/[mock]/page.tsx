"use client";
import MockResults from "@/components/mock/MockResults";
import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import {useParams} from "next/navigation";
import {useAuth} from "@/context/AuthContext"
import {getSessionsForMock, getMockSessionsRecords} from "@/lib/db/prod";
import FullPageLoading from "@/components/shared/FullPageLoading";

const passScoreForStation = 9;
const stationCountForPass = 13;

const page = () => {
  const [showPerformance, setShowPerformance] = useState(true);
  const [results, setResults] = useState(null);
  const router = useRouter();
  const {mock} = useParams();
  const {user} = useAuth()


  useEffect(() => {
    const work = async () => {
      if (user && mock) {
        const sessionIds = await getSessionsForMock(user.id, mock);
        const sessions = await getMockSessionsRecords(sessionIds);

        const results = sessions.map((session) => {
          return {
            id: session.id,
            station: session.diagnosis,
            score: session.total,
            grade: session.total >= passScoreForStation ? "pass" : "fail",
            stationId: session.station
          }
        })

        setResults(results);

        console.log({sessionIds, sessions, mock, user, results});
      }
    }

    work();
  }, [mock, user])

  function transformResults(results) {
  const stationsPassed = results.filter(item => item.score > passScoreForStation).length;
  return { stationsPassed, pass: stationsPassed > stationCountForPass };
}

console.log({results});


  const navigateToResult = (id, stationId) => {
    router.push(`/results/${id}?isMockStation=true&mock=${mock}&station=${stationId}`);
  };

  if (!results) {
    return <FullPageLoading text="We are processing your result, hang tight , this might take up to 15 seconds."/>;
  }

  return (
    <MockResults
      togglePerfomance={() => setShowPerformance((prev) => !prev)}
      transformResults={transformResults}
      showPerformance={showPerformance}
      navigateToMock={() => router.push("/mocks")}
      navigateToResult={navigateToResult}
      results={results}
    />
  );
};

export default page;
