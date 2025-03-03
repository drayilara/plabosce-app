"use client";
import Slider from "@/components/shared/Slider";
import OnboardingFieldContainer from "./OnboardingFieldContainer";

const OnboardingWeeklyTarget = ({
  selected,
  handleSelectedWeeklyTarget,
  prevOnClick,
  isWeeklyTargetActive,
  handleSubmitFields,
  skipOnboard,
}) => {
  const options = [
    {
      title: "Casual",
      emoji: "🔮",
      stats: "3 - 5 stats. / per wk",
      label: "Light Practice",
      color: "bg-[#eaea00]",
    },
    {
      title: "Focused",
      emoji: "⚡",
      stats: "6 - 7 stats. / per wk",
      label: "Recommended",
      color: "bg-[#49da01]",
    },
    {
      title: "Intense",
      emoji: "🔥",
      stats: "8+ stats. / per wk",
      label: "High Performance",
      color: "bg-[#ea281e]",
    },
  ];

  return (
    <OnboardingFieldContainer
      fieldCta={"What’s your weekly target?"}
      fieldText="Set a weekly goal for the number of stations to practice with."
      prevOnClick={prevOnClick}
      colorScheme={isWeeklyTargetActive ? "yellow" : "light"}
      fieldBtnOnclick={handleSubmitFields}
      field={
        <Slider
          options={options}
          selected={selected}
          onClick={handleSelectedWeeklyTarget}
        />
      }
      currentStep={3}
      fieldBtnText="Finish"
      skipOnboard={skipOnboard}
    />
  );
};

export default OnboardingWeeklyTarget;
