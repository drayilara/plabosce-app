import PreviousIcon from "@/components/icons/PreviousIcon";

const OnboadingProgressBar = ({
  totalSteps,
  currentStep,
  previous = true,
  prevOnClick,
  skipOnboard,
}) => {
  return (
    <div className="h-8 justify-between items-center inline-flex w-full mt-[22px]">
      {previous ? (
        <div onClick={prevOnClick}>
          <PreviousIcon />
        </div>
      ) : (
        <div className="w-8 h-8 bg-transparent"></div>
      )}
      <div className="h-2 justify-start items-start gap-2 inline-flex">
        {[...Array(totalSteps)].map((_, index) => (
          <div
            key={index}
            className={`w-8 h-2 relative rounded-[77.78px] overflow-hidden ${
              index < currentStep ? "bg-[#0627ee]" : "bg-[#E5E5E5]"
            }`}
          >
            <div className="w-[23px] h-0.5 bg-white/20 rounded-[100px]" />
          </div>
        ))}
      </div>
      <button
        type="button"
        className="text-center text-[#0627ee] text-sm font-bold leading-tight"
        onClick={(e) => skipOnboard(e)}
      >
        SKIP
      </button>
    </div>
  );
};

export default OnboadingProgressBar;
