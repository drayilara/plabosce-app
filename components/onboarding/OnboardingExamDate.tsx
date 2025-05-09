import OnboardingFieldContainer from "./OnboardingFieldContainer";

const OnboardingExamDate = ({
  formattedInputDateValue,
  fieldDisplay,
  handleSubmitFields,
  selectedDate,
  handleInputClick,
  movetoOnboardWeeklyTarget,
  prevOnClick = () => {},
  isExamDateActive,
  skipOnboard,
}) => {
  return (
    /* @ts-ignore */
    <OnboardingFieldContainer
      fieldDisplay={fieldDisplay}
      handleSubmitFields={handleSubmitFields}
      currentStep={2}
      fieldCta="When are you taking the exam?"
      fieldText="Select a date that you plan to take the exam"
      prevOnClick={prevOnClick}
      colorScheme={isExamDateActive ? "yellow" : "light"}
      skipOnboard={skipOnboard}
      formattedInputDateValue={formattedInputDateValue}
      field={
        <input
          type="text"
          className="h-full py-2 placeholder-[#a0a0a0] text-[#0c0d00] text-lg font-bold font-['Oswald'] max-w-md w-full outline-none border-blue-500 border-2 rounded-lg pl-4"
          placeholder="click here to select a date"
          value={selectedDate ? selectedDate : ""}
          readOnly
          onClick={handleInputClick}
        />
      }
    />
  );
};

export default OnboardingExamDate;
