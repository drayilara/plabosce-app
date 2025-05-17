"use client";
import { useMemo, useState, useEffect } from "react";
import Dashboard from "@/components/dashboard/Dashboard";
import ExamDateModal from "@/components/dashboard/ExamDateModal";
import { useAuth } from "@/context/AuthContext";
import { useNavContext } from "@/context/NavContext";
import { getUserFields, updateUserField } from "@/lib/db/prod";
import { AnimatePresence } from "framer-motion";
import {  getAllCompletedStations, getStationsCount } from "@/lib/db/prod";
import transformSessionsToChartData from "@/lib/transformSessionsToChartData";
import calculateTimeLeft from "@/lib/calculateTimeLeft";
import FullPageLoading from "@/components/shared/FullPageLoading";
import {toast} from "react-hot-toast"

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

  useEffect(() => {
    if (!user?.id) return;

    Promise.all([
      getUserFields(user.id),
      getAllCompletedStations(user.id),
      getStationsCount(),
    ])
      .then(([fields, sessions, count]) => {
        setUserFields(fields);
        setShowWhatsapp(fields?.whatsapp === false);

        const unique = new Set(sessions.map((s) => s.station));
        setCompletedStations(unique.size);
        setTotalStations(count);

        setChartData(transformSessionsToChartData(sessions, mode));
      })
      .catch(() => {
        console.error("Error fetching dashboard data: ", error);
        toast.error("Error fetching dashboard data, please try again later.");
      });
  }, [user?.id, fieldUpdated, mode]);

  useEffect(() => {
    if (userFields?.exam_date) {
      const today = new Date().toISOString().split("T")[0];
      const examDateFormatted = new Date(userFields.exam_date)
        .toISOString()
        .split("T")[0];
      setIsTodayExamDate(today === examDateFormatted);
    }
  }, [userFields?.exam_date]);

  const targetDate = useMemo(() => {
    const dateStr =
      userFields?.exam_date ?? new Date().toISOString().split("T")[0];
    return new Date(`${dateStr}T00:00:00`).getTime();
  }, [userFields?.exam_date]);

  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft(targetDate));

  useEffect(() => {
    const timer = setInterval(
      () => setTimeLeft(calculateTimeLeft(targetDate)),
      1000
    );
    return () => clearInterval(timer);
  }, [targetDate]);

  const handleSelect = (date) => {
    if (!date) return;
    const isoDate = new Date(date.getTime() - date.getTimezoneOffset() * 60000)
      .toISOString()
      .split("T")[0];
    setSelectedDate(isoDate);
  };

  const closeDatePicker = async () => {
  if (!selectedDate) return;
  try {
    await updateUserField(user?.id, "exam_date", selectedDate);
    setDisplay("dashboard");
    setFieldUpdated(`exam_date ${selectedDate}`);
  } catch (err) {
    console.error("Error saving exam date: ", err);
    toast.error("Couldn't save exam date, please try again.");
  }
};

  const joinChannel = async () => {
  try {
    await updateUserField(user?.id, "whatsapp", true);
    setFieldUpdated("whatsapp true");
  } catch (err) {
    console.error("error confirming this user joined whatsapp: ", err);
  }
};

  if (!user) return <FullPageLoading text="Loading..." />;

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
