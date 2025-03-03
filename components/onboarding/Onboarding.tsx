"use client";
import OnboardingLayout from "@/layouts/AuthAndOnboardingLayout";
import OnboadingProgressBar from "./OnboadingProgressBar";
import OnboardingName from "./OnboardingName";
import Slider from "@/components/shared/Slider";
import OnboardingWeeklyTarget from "./OnboardingWeeklyTarget";
import OnboardingExamDate from "./OnboardingExamDate";
import CustomDatePicker from "@/components/shared/CustomDatePicker";

const Onboarding = ({
  selectedDate,
  formattedInputDateValue,
  handleSelect,
  isOpen,
  setIsOpen,
  fieldDisplay,
  handleOnboardName,
  selectedWeeklyTarget,
  handleSelectedWeeklyTarget,
  handleInputClick,
  closeDatePicker,
  movetoOnboardWeeklyTarget,
  goBackToOnboardingName,
  goBackToOnboardingExamDate,
  register,
  isFirstNameActive,
  isExamDateActive,
  isWeeklyTargetActive,
  handleSubmitFields,
  skipOnboard,
}) => {
  return (
    <OnboardingLayout>
      {fieldDisplay === "onboardName" && (
        <OnboardingName
          fieldBtnOnclick={handleOnboardName}
          register={register}
          isFirstNameActive={isFirstNameActive}
          skipOnboard={skipOnboard}
        />
      )}
      {fieldDisplay === "onboardExamDate" && (
        <OnboardingExamDate
          selectedDate={formattedInputDateValue}
          handleInputClick={handleInputClick}
          movetoOnboardWeeklyTarget={movetoOnboardWeeklyTarget}
          prevOnClick={goBackToOnboardingName}
          isExamDateActive={isExamDateActive}
          skipOnboard={skipOnboard}
        />
      )}

      {fieldDisplay === "calenderModal" && isOpen && (
        <CustomDatePicker
          selectedDate={selectedDate}
          closeDatePicker={closeDatePicker}
          isOpen={isOpen}
          setIsOpen={setIsOpen}
          handleSelect={handleSelect}
        />
      )}
      {fieldDisplay === "onboardWeeklyTarget" && (
        <OnboardingWeeklyTarget
          selected={selectedWeeklyTarget}
          handleSelectedWeeklyTarget={handleSelectedWeeklyTarget}
          prevOnClick={goBackToOnboardingExamDate}
          isWeeklyTargetActive={isWeeklyTargetActive}
          handleSubmitFields={handleSubmitFields}
          skipOnboard={skipOnboard}
        />
      )}
    </OnboardingLayout>
  );
};

export default Onboarding;
