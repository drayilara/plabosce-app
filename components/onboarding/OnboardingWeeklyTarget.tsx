"use client";
import Slider from "@/components/shared/Slider";
import OnboardingFieldContainer from "./OnboardingFieldContainer";
import {weeklyTargets} from "@/lib/constants";

const OnboardingWeeklyTarget = ({
  fieldDisplay,
  selected,
  handleSelectedWeeklyTarget,
  prevOnClick,
  isWeeklyTargetActive,
  handleSubmitFields,
  skipOnboard,
}) => {
  return (
    /* @ts-ignore */
    <OnboardingFieldContainer
      handleSubmitFields={handleSubmitFields}
      fieldDisplay={fieldDisplay}
      fieldCta={"What’s your weekly target?"}
      fieldText="Set a weekly goal for the number of stations to practice with."
      prevOnClick={prevOnClick}
      colorScheme={isWeeklyTargetActive ? "yellow" : "light"}
      field={
        <Slider
          options={weeklyTargets}
          selected={selected}
          onClick={handleSelectedWeeklyTarget}
        />
      }
      selectedweeklyTarget={selected}
      currentStep={3}
      fieldBtnText="Finish"
      skipOnboard={skipOnboard}
    />
  );
};

export default OnboardingWeeklyTarget;
