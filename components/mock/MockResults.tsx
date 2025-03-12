import { CancelIconWithBorder } from "../icons/CancelIcon";
import Button from "../shared/Button";
import Divider from "../shared/Divider";
import MockResultCard from "./MockResultCard";

const MockResults = ({
  togglePerfomance,
  showPerformance,
  navigateToMock,
  navigateToResult,
  results,
}) => {
  return (
    <div className=" bg-white bg-[url('/assets/celebration.svg')] bg-contain bg-no-repeat p-6 ">
      <section className="flex justify-between items-center mb-[42px] max-w-5xl w-full mx-auto">
        <div className="w-9 h-9"></div>
        <h3 className="text-[#0c0d00] text-xl font-bold">Results</h3>
        <button>
          <CancelIconWithBorder />
        </button>
      </section>
      <span className="block text-center text-[#0c0d00] text-5xl font-bold  leading-[67.20px]">
        PASS
      </span>
      <section className="my-8 w-full max-w-5xl mx-auto">
        <Divider
          onClick={togglePerfomance}
          rotate={showPerformance}
          title={"Performance"}
        />
        {showPerformance && (
          <div
            className={`mt-8 flex flex-col gap-3 transition-all duration-300 ease-in-out scrollbar-hide`}
          >
            {results.map((result, idx) => (
              <MockResultCard
                key={idx}
                mockResult={result}
                navigateToResult={navigateToResult}
              />
            ))}
          </div>
        )}
      </section>
      <Button
        colorScheme={"yellow"}
        extraStyles="font-bold leading-tight mt-8  mx-auto"
        onClick={navigateToMock}
      >
        {"Close"}
      </Button>
    </div>
  );
};

export default MockResults;
