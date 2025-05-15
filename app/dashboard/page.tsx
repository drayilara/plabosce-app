"use client";
import {useMemo} from "react";
import Dashboard from "@/components/dashboard/Dashboard";
import ExamDateModal from "@/components/dashboard/ExamDateModal";
import { useAuth } from "@/context/AuthContext";
import { useNavContext } from "@/context/NavContext";
import { updateUserField, getDashboardData } from "@/lib/db/prod";
import { AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import { useState, useEffect, useCallback } from "react";
import transformSessionsToChartData from "@/lib/transformSessionsToChartData";
import calculateTimeLeft from "@/lib/calculateTimeLeft";
import FullPageLoading from "@/components/shared/FullPageLoading";
import { toast } from "react-hot-toast";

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
  const [isLoading, setIsLoading] = useState(true);
  const [sessions, setSessions] = useState([]);

  // Fetch dashboard data only once on initial load
  useEffect(() => {
    const fetchDashboardData = async () => {
      if (!user?.id) return;
      
      try {
        setIsLoading(true);
        const data = await getDashboardData(user.id);
        
        // Update all states at once
        setUserFields(data.userFields);
        setCompletedStations(data.completedStations);
        setTotalStations(data.totalStations);
        setShowWhatsapp(data.userFields.whatsapp === false);
        setSessions(data.recentSessions);
      } catch (error) {
        toast.error("Could not load your dashboard. Please try again.")
        console.error("Error fetching dashboard data:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchDashboardData();
  }, [user?.id]); // Removed fieldUpdated dependency

  // Transform chart data when mode changes - this won't trigger a reload
  useEffect(() => {
    if (sessions.length > 0) {
      const transformedData = transformSessionsToChartData(sessions, mode);
      setChartData(transformedData);
    }
  }, [mode, sessions]);

  // Check if today is exam date
  useEffect(() => {
    if (userFields?.exam_date) {
      const today = new Date().toISOString().split("T")[0];
      const examDateFormatted = new Date(userFields?.exam_date)
        .toISOString()
        .split("T")[0];
      setIsTodayExamDate(today === examDateFormatted);
    }
  }, [userFields?.exam_date]);

  // Calculate time left till exam date
  const targetDate = useMemo(() => {
    const dateStr = userFields?.exam_date ?? new Date().toISOString().split("T")[0];
    return new Date(`${dateStr}T00:00:00`).getTime();
  }, [userFields?.exam_date]);
  
  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft(targetDate));

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft(targetDate));
    }, 1000);

    return () => clearInterval(timer);
  }, [targetDate]);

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

  const joinChannel = async () => {
    try {
      await updateUserField(user?.id, "whatsapp", true);
      setFieldUpdated(`Whatsapp true`);
    } catch (error) {
      console.error("A problem occurred:", error);
    }
  };

  if (!user || isLoading) {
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
