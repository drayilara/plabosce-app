"use client";
import OnboardingLayout from "@/layouts/AuthAndOnboardingLayout";
import OnboadingProgressBar from "./OnboadingProgressBar";
import OnboardingName from "./OnboardingName";
import Slider from "@/components/shared/Slider";
import OnboardingWeeklyTarget from "./OnboardingWeeklyTarget";
import OnboardingExamDate from "./OnboardingExamDate";
import CustomDatePicker from "@/components/shared/CustomDatePicker";

const Onboarding = ({
  firstNameValue,
  selectedWeeklyTarget,
  selectedDate,
  formattedInputDateValue,
  handleSelect,
  isOpen,
  setIsOpen,
  fieldDisplay,
  handleOnboardName,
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
      <section className="px-[24px] pt-[16px] pb-[24px]">
        {/* We will now handle name from what was given to us by Google, and can also be added in settings later */}
      {/* {fieldDisplay === "onboardName" && (
          <OnboardingName
          firstNameValue={firstNameValue}
          fieldDisplay={fieldDisplay}
          handleSubmitFields={handleSubmitFields}
          register={register}
          isFirstNameActive={isFirstNameActive}
          skipOnboard={skipOnboard}
          />
      )} */}
      {fieldDisplay === "onboardExamDate" && (
        <OnboardingExamDate
          formattedInputDateValue={formattedInputDateValue}
          fieldDisplay={fieldDisplay}
          handleSubmitFields={handleSubmitFields}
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
        {/* This can be added in settings later */}
      {/* {fieldDisplay === "onboardWeeklyTarget" && (
        <OnboardingWeeklyTarget
          fieldDisplay={fieldDisplay}
          handleSubmitFields={handleSubmitFields}
          selected={selectedWeeklyTarget}
          handleSelectedWeeklyTarget={handleSelectedWeeklyTarget}
          prevOnClick={goBackToOnboardingExamDate}
          isWeeklyTargetActive={isWeeklyTargetActive}
          skipOnboard={skipOnboard}
        />
      )} */}
      </section>
    </OnboardingLayout>
  );
};

export default Onboarding;
