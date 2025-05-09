"use client";
import Onboarding from "@/components/onboarding/Onboarding";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { updateUserField } from "@/lib/db/prod";
import { useAuth } from "@/context/AuthContext";

const Page = () => {
  const [selectedDate, setSelectedDate] = useState(null);
  const [formattedInputDateValue, setFormattedInputDateValue] = useState(""); //format date to dd-mm-yyyy
  const [fieldDisplay, setFieldDisplay] = useState("onboardName");

  /* "onboardName", "onboardExamDate"  */

  const [selectedweeklyTarget, setSelectedWeeklyTarget] = useState(null);
  const [isOpen, setIsOpen] = useState(false);
  //tracking button active background
  const [isFirstNameActive, setIsFirstNameActive] = useState(false);
  const [isExamDateActive, setIsExamDateActive] = useState(false);
  const [isWeeklyTargetActive, setIsWeeklyTargetActive] = useState(false);

  const router = useRouter();

  const { user, session } = useAuth();

  console.log("user: ", user);
  console.log("session: ", session);

  const { register, watch } = useForm();

  const firstNameValue = watch("firstName", "");
  useEffect(() => {
    setIsFirstNameActive(firstNameValue.trim() !== "");
  }, [firstNameValue]);

  //onboarding name
  const handleOnboardName = () => {
    setFieldDisplay("onboardExamDate");
  };

  //onboarding exam date
  const openDatePicker = () => {
    setFieldDisplay("calenderModal");
    setIsOpen(true);
  };

  //selecting date and changing the format
  const handleSelect = (date) => {
    const getOrdinal = (day) => {
      if (day > 3 && day < 21) return "th"; // Covers 11th-19th
      switch (day % 10) {
        case 1:
          return "st";
        case 2:
          return "nd";
        case 3:
          return "rd";
        default:
          return "th";
      }
    };

    if (!date) return "";
    const options = { weekday: "long" };
    const day = date.getDate();

    const formatDate = `${date.toLocaleDateString(
      "en-US",
      options
    )} ${day}${getOrdinal(day)}, ${date.getFullYear()}`;

    const formattedInputDate = `${date.getDate()}-${
      date.getMonth() + 1
    }-${date.getFullYear()}`;

    const isoDate = new Date(date.getTime() - date.getTimezoneOffset() * 60000)
      .toISOString()
      .split("T")[0];
    setSelectedDate(isoDate);
    setFormattedInputDateValue(formattedInputDate);
  };

  const handleCloseDatePicker = () => {
    setIsOpen(false);
    setFieldDisplay("onboardExamDate");
    setIsExamDateActive(true); //for button active background
  };

  const movetoOnboardWeeklyTarget = () => {
    setFieldDisplay("onboardWeeklyTarget");
  };

  //onboarding weekly target
  const handleSelectedWeeklyTarget = (value) => {
    setSelectedWeeklyTarget(value);
    setIsWeeklyTargetActive(true);
  };

  const handleSubmitFields = async (field) => {
    if (field === "onboardName") {
      await updateUserField(user?.id, "name", firstNameValue);
      setFieldDisplay("onboardExamDate");
    } else if (field === "onboardExamDate") {
      await updateUserField(user?.id, "exam_date", selectedDate);
      setFieldDisplay("onboardWeeklyTarget");
    } else if (field === "onboardWeeklyTarget") {
      await updateUserField(
        user?.id,
        "weekly_practice_target",
        selectedweeklyTarget
      );
      router.push("/paywall");
    }
  };

  const handleSkipOnboard = (e) => {
    e.preventDefault();
    router.push("/paywall");
  };

  return (
    <div>
      <Onboarding
        selectedDate={selectedDate}
        firstNameValue={firstNameValue}
        formattedInputDateValue={formattedInputDateValue}
        selectedWeeklyTarget={selectedweeklyTarget}
        closeDatePicker={handleCloseDatePicker}
        handleSelect={handleSelect}
        isOpen={isOpen}
        setIsOpen={setIsOpen}
        handleOnboardName={handleOnboardName}
        handleSelectedWeeklyTarget={handleSelectedWeeklyTarget}
        fieldDisplay={fieldDisplay}
        handleInputClick={openDatePicker}
        movetoOnboardWeeklyTarget={movetoOnboardWeeklyTarget}
        goBackToOnboardingName={() => setFieldDisplay("onboardName")}
        goBackToOnboardingExamDate={() => setFieldDisplay("onboardExamDate")}
        register={register}
        isFirstNameActive={isFirstNameActive}
        isExamDateActive={isExamDateActive}
        isWeeklyTargetActive={isWeeklyTargetActive}
        handleSubmitFields={handleSubmitFields}
        skipOnboard={handleSkipOnboard}
      />
    </div>
  );
};

export default Page;
