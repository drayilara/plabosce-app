import Button from "@/components/shared/Button";
import OnboadingProgressBar from "./OnboadingProgressBar";

const OnboardingFieldContainer = ({
  fieldCta,
  fieldText,
  fieldBtnText = "Continue",
  fieldBtnOnclick = () => {},
  field,
  precedingField = true,
  currentStep,
  colorScheme = "light",
  prevOnClick = () => {},
  skipOnboard,
}) => {
  return (
    <form>
      <OnboadingProgressBar
        totalSteps={3}
        currentStep={currentStep}
        previous={precedingField}
        prevOnClick={prevOnClick}
        skipOnboard={skipOnboard}
      />
      <section className="flex flex-col  items-center h-full pt-16">
        <h2 className="text-center text-[#0c0d00] text-[26px] font-bold mb-3">
          {fieldCta}
        </h2>
        <p className="text-center text-[#767676] text-sm font-medium leading-tight mb-8">
          {fieldText}
        </p>
        {field}
        <Button
          colorScheme={colorScheme as any}
          extraStyles="font-bold leading-tight my-8"
          onClick={fieldBtnOnclick}
        >
          {fieldBtnText}
        </Button>
      </section>
    </form>
  );
};

export default OnboardingFieldContainer;
