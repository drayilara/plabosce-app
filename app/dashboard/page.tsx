"use client";
import {useMemo} from "react";
import Dashboard from "@/components/dashboard/Dashboard";
import ExamDateModal from "@/components/dashboard/ExamDateModal";
import { useAuth } from "@/context/AuthContext";
import { useNavContext } from "@/context/NavContext";
import { getUserFields, updateUserField } from "@/lib/db/prod";
import { AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import { getAllCompletedStations } from "@/lib/db/prod";
import { useState, useEffect } from "react";
import transformSessionsToChartData from "@/lib/transformSessionsToChartData";
import { getAllStations } from "@/lib/db/dev";
import calculateTimeLeft from "@/lib/calculateTimeLeft";
import Link from "next/link";
import FullPageLoading from "@/components/shared/FullPageLoading";

const Page = () => {
  const { user } = useAuth();

  const {
    userFields,
    setUserFields,
    completedStations,
    setCompletedStations,
    totalStations,
    setTotalStations,
    chartData,
    setChartData,
  } = useNavContext();

  const [fieldUpdated, setFieldUpdated] = useState("");
  const [display, setDisplay] = useState("dashboard");
  const [mode, setMode] = useState("week");
  const [isTodayExamDate, setIsTodayExamDate] = useState(false);
  const [loading, setLoading] = useState(false);
  const [selectedDate, setSelectedDate] = useState(null);
  const [showWhatsapp, setShowWhatsapp] = useState(false);

    /* useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;

      timer = setTimeout(() => {
        if (totalStations === 0) {
          // hard refresh after 2s of no data
          window.location.reload();
        }
      }, 2000);

    return () => {
      clearTimeout(timer);
    };
  }, []); */

  //fetching fields
  useEffect(() => {
    const fetchUserFields = async () => {
      if (!user?.id) return;
      const fields = await getUserFields(user.id);
      if (fields) {
        setUserFields(fields);
        setShowWhatsapp(fields.whatsapp === false);
      }
    };

    const fetchStations = async () => {
      if (!user?.id) return;

      const completed = await getAllCompletedStations(user.id);
      const stations = await getAllStations();
      // Extract unique station IDs from completed sessions
      const uniqueCompletedStations = Array.from(
        new Set(completed.map((session) => session.station))
      );
      setCompletedStations(uniqueCompletedStations.length);
      setTotalStations(stations.length);
    };

    fetchUserFields();
    fetchStations();
  }, [user?.id, fieldUpdated]);

  //function for coutdown timer

  // check if today is examDate

  useEffect(() => {
    if (userFields?.exam_date) {
      const today = new Date().toISOString().split("T")[0];
      const examDateFormatted = new Date(userFields?.exam_date)
        .toISOString()
        .split("T")[0];
      setIsTodayExamDate(today === examDateFormatted);
    }
  }, [userFields?.exam_date]);

  //calcute time left till exam date

  const targetDate = useMemo(() => {
  const dateStr =
    userFields?.exam_date ?? new Date().toISOString().split("T")[0];
  return new Date(`${dateStr}T00:00:00`).getTime();
}, [userFields?.exam_date]);

/*   const targetDate = new Date(
    `${
      userFields?.exam_date || new Date().toISOString().split("T")[0]
    }T00:00:00`
  ).getTime(); */
  
  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft(targetDate));

  // 2. Create the interval only once per targetDate
useEffect(() => {
  const timer = setInterval(() => {
    setTimeLeft(calculateTimeLeft(targetDate));
  }, 1000);

  return () => clearInterval(timer);
}, [targetDate]);

/*   useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft(targetDate));
    }, 1000);

    return () => clearInterval(timer); // Cleanup on unmount
  }, [targetDate]); */

  const handleSelect = (date) => {
    if (!date) return "";

    const isoDate = new Date(date.getTime() - date.getTimezoneOffset() * 60000)
      .toISOString()
      .split("T")[0];
    setSelectedDate(isoDate);
  };

  const closeDatePicker = async () => {
    if (!selectedDate) {
      console.log("No date selected.");
      return;
    }
    setLoading(true);
    try {
      await updateUserField(user?.id, "exam_date", selectedDate);
      setDisplay("dashboard");
      setFieldUpdated(`Field updated to ${selectedDate}`);
    } catch (error) {
      console.error("A problem occurred:", error);
    } finally {
      setLoading(false);
    }
  };

  //chart
  useEffect(() => {
    const getChartData = async () => {
      if (user) {
        const response = await getAllCompletedStations(user.id);
        const chartData = transformSessionsToChartData(response, mode);
        setChartData(chartData);
      }
    };

    getChartData();
  }, [user]);

  //Whatsapp
  const joinChannel = async () => {
    try {
      await updateUserField(user?.id, "whatsapp", true);
      setFieldUpdated(`Whatsapp true`);
    } catch (error) {
      console.error("A problem occurred:", error);
    }
  };

  if (!user) {
    return <FullPageLoading text="Loading..." />;
  }

  return (
    <>
      {display === "dashboard" && (
        <Dashboard
          user={user}
          field={userFields}
          timeLeft={timeLeft}
          openDateModal={() => setDisplay("date-modal")}
          isTodayExamDate={isTodayExamDate}
          chartData={chartData}
          mode={mode}
          setMode={setMode}
          completedStations={completedStations}
          totalStations={totalStations}
          closeWhatsapp={() => setShowWhatsapp(false)}
          showWhatsapp={showWhatsapp}
          joinChannel={joinChannel}
        />
      )}
      <AnimatePresence>
        {display === "date-modal" && (
          <ExamDateModal
            selectedDate={selectedDate}
            closeDatePicker={closeDatePicker}
            handleSelect={handleSelect}
            display={display}
            loading={loading}
            disabled={loading}
            closeDateModal={() => setDisplay("dashboard")}
          />
        )}
      </AnimatePresence>
    </>
  );
};

export default Page;
