import OnboardingFieldContainer from "./OnboardingFieldContainer";

const OnboardingName = ({
  firstNameValue,
  fieldDisplay,
  register,
  isFirstNameActive,
  skipOnboard,
  handleSubmitFields,
}) => {
  return (
    /* @ts-ignore */
    <OnboardingFieldContainer
      fieldCta={"What should we call you?"}
      fieldText=" Choose a name, preferably your first name. You can always change this
    later."
      field={
        <input
          {...register("firstName")}
          className="h-full py-2 placeholder-[#a0a0a0] text-[#0c0d00] text-lg font-bold font-['Oswald'] max-w-md w-full outline-none border-blue-500 border-2 rounded-lg pl-4"
          placeholder="Enter your name here"
          type="text"
        />
      }
      firstNameValue={firstNameValue}
      fieldDisplay={fieldDisplay}
      currentStep={1}
      precedingField={false}
      handleSubmitFields={handleSubmitFields}
      colorScheme={isFirstNameActive ? "yellow" : "light"}
      skipOnboard={skipOnboard}
    />
  );
};

export default OnboardingName;
