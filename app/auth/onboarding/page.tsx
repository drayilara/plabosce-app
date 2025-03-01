"use client";
import Onboarding from "@/components/auth/onboarding/Onboarding";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";

const page = () => {
  const [selectedDate, setSelectedDate] = useState(null);
  const [formattedInputDateValue, setFormattedInputDateValue] = useState(""); //format date to dd-mm-yyyy
  const [fieldDisplay, setFieldDisplay] = useState("onboardName");

  const [selectedweeklyTarget, setSelectedWeeklyTarget] = useState(null);
  const [isOpen, setIsOpen] = useState(false);
  //tracking button active background
  const [isFirstNameActive, setIsFirstNameActive] = useState(false);
  const [isExamDateActive, setIsExamDateActive] = useState(false);
  const [isWeeklyTargetActive, setIsWeeklyTargetActive] = useState(false);

  const router = useRouter();

  const { register, watch } = useForm();

  const firstNameValue = watch("firstName", "");
  useEffect(() => {
    setIsFirstNameActive(firstNameValue.trim() !== ""); // Check if field is populated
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

    setSelectedDate(formatDate);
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

  //submitting all fields with finish button on weekly target
  const handleSubmitFields = () => {
    console.log("submitted");
    router.push("/auth/paywall");
  };

  return (
    <div>
      <Onboarding
        selectedDate={selectedDate}
        formattedInputDateValue={formattedInputDateValue}
        closeDatePicker={handleCloseDatePicker}
        handleSelect={handleSelect}
        isOpen={isOpen}
        setIsOpen={setIsOpen}
        handleOnboardName={handleOnboardName}
        selectedWeeklyTarget={selectedweeklyTarget}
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
        skipOnboard={() => {}}
      />
    </div>
  );
};

export default page;
