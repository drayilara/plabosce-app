import Button from "@/components/shared/Button";
import OnboadingProgressBar from "./OnboadingProgressBar";

const OnboardingFieldContainer = ({
  firstNameValue,
  formattedInputDateValue,
  selectedweeklyTarget,
  fieldCta,
  fieldText,
  fieldBtnText = "Continue",
  handleSubmitFields,
  field,
  precedingField = true,
  currentStep,
  colorScheme = "light",
  prevOnClick = () => {},
  skipOnboard,
  fieldDisplay,
}) => {
  
    const isButtonDisabled =
    (currentStep === 1 && !firstNameValue) ||
    (currentStep === 2 && !formattedInputDateValue) ||
      (currentStep === 3 && !selectedweeklyTarget?.title);
  
  console.log("selectedweeklyTarget", selectedweeklyTarget);
  
  return (
    <form>
      {/* <OnboadingProgressBar
        totalSteps={3}
        currentStep={currentStep}
        previous={precedingField}
        prevOnClick={prevOnClick}
        skipOnboard={skipOnboard}
      /> */}
      
      <section className="flex flex-col  items-center h-full pt-16">
        <h2 className="text-center text-[#0c0d00] text-[26px] font-bold mb-1">
          {fieldCta}
        </h2>
        <p className="text-center text-[#767676] text-sm font-medium leading-tight mb-8">
          This is all we need to set up your account.
        </p>
        <p className="text-center text-[#767676] text-sm font-medium leading-tight mb-8">
          {fieldText}
        </p>
        {field}
        <Button
          colorScheme={colorScheme as any}
          extraStyles="font-bold leading-tight my-8"
          disabled={isButtonDisabled}
          onClick={async () => {
            await handleSubmitFields(fieldDisplay);
          }}
        >
          {fieldBtnText}
        </Button>
      </section>
    </form>
  );
};

export default OnboardingFieldContainer;
