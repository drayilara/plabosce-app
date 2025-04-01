import { CancelIconWithBorder } from "../icons/CancelIcon";
import Button from "../shared/Button";
import Divider from "../shared/Divider";
import MockResultCard from "./MockResultCard";

const MockResults = ({
  togglePerfomance,
  transformResults,
  showPerformance,
  navigateToMock,
  navigateToResult,
  results,
}) => {
  const { pass, stationsPassed } = transformResults(results);
  return (
    <div className=" bg-white bg-[url('/assets/celebration.svg')] bg-contain bg-no-repeat p-6 ">
      <section className="flex justify-between items-center mb-[42px] max-w-[700px] w-full mx-auto">
        <div className="w-9 h-9"></div>
        <h3 className="text-[#0c0d00] text-xl font-bold">Results</h3>
        <button onClick={navigateToMock}>
          <CancelIconWithBorder />
        </button>
      </section>
      <section>
        <span className="block text-center text-[#0c0d00] text-5xl font-bold  leading-[67.20px] mb-2">
          {pass ? "PASS" : "FAIL"}
        </span>
        <span className="block text-center text-[#0c0d00] text-xs leading-[32.40px]">
          You passed <span className="text-xl">{stationsPassed}</span>/
          <span className="text-xs">{results.length}</span> stations
        </span>
      </section>
      <section className="my-8 w-full max-w-[700px] mx-auto">
        <Divider
          onClick={togglePerfomance}
          rotate={showPerformance}
          title={"Performance"}
        />
        {showPerformance && (
          <div
            className={`mt-8 flex flex-col gap-3 transition-all duration-300 ease-in-out overflow-y-scroll max-h-[400px] py-2`}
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
