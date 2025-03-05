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
    <OnboardingFieldContainer
      fieldDisplay={fieldDisplay}
      handleSubmitFields={handleSubmitFields}
      currentStep={2}
      fieldCta="When are you taking the exam?"
      fieldText="Select a date that you plan to take the exam"
      fieldBtnOnclick={movetoOnboardWeeklyTarget}
      prevOnClick={prevOnClick}
      colorScheme={isExamDateActive ? "yellow" : "light"}
      skipOnboard={skipOnboard}
      formattedInputDateValue={formattedInputDateValue}
      field={
        <input
          type="text"
          className="h-full py-2 placeholder-gray-400 text-black text-lg font-bold max-w-md  w-full outline-none cursor-pointer"
          placeholder="dd-mm-yyyy"
          value={selectedDate ? selectedDate : ""}
          readOnly
          onClick={handleInputClick}
        />
      }
    />
  );
};

export default OnboardingExamDate;
