import { CancelIconWithBorder } from "@/components/icons/CancelIcon";
import ScoreIndicator from "./ScoreIndicator";
import Divider from "@/components/shared/Divider";
import Performance from "./Performance";
import IpsHandIcon, {
  DGChatIcon,
  DialogIcon,
} from "@/components/icons/PerformanceIcons";
import CountDown from "@/components/icons/Countdown";
import Button from "@/components/shared/Button";

const Result = ({
  station,
  module,
  score,
  performanceFeedBack,
  navigateToModules,
  text,
  setText,
  showPerformance,
  togglePerfomance,
  navigateToStation,
  handleInterPersonal,
  handleDataGathering,
  handleManagement,
}) => {
  const maxChars = 100;
  return (
    <div className=" bg-white bg-[url('/assets/celebration.svg')] bg-contain bg-no-repeat p-6 ">
      <section className="flex justify-between items-center mb-[45px] max-w-5xl w-full mx-auto">
        <div className="w-9 h-9"></div>
        <h3 className="text-[#0c0d00] text-xl font-bold">Results</h3>
        <button>
          <CancelIconWithBorder />
        </button>
      </section>
      <section className="self-stretch flex flex-col justify-center gap-2 w-full">
        <div className="flex flex-col justify-center items-center">
          <h4 className=" text-[#0c0d00] text-lg font-bold ">{station}</h4>
          <span className=" text-[#767676] text-xs font-medium  leading-none">
            {module}
          </span>
        </div>
        <div className="self-stretch flex flex-col justify-start items-center">
          <div className="self-stretch  text-center mb-1.5">
            <span className="text-[#0c0d00] text-5xl font-bold ">{score}</span>
            <span className="text-[#767676] text-sm font-medium">/12</span>
          </div>
          <div className=" text-center  text-[#767676] text-xs font-medium  leading-none">
            Total score
          </div>
        </div>
      </section>
      <section>
        <ScoreIndicator score={score} />
      </section>
      <section className="my-8 w-full max-w-5xl mx-auto">
        <Divider
          onClick={togglePerfomance}
          rotate={showPerformance}
          title={"Performance"}
        />
        <div
          className={`mt-8 flex flex-col gap-3 transition-all duration-300 ease-in-out scrollbar-hide ${
            showPerformance ? " opacity-100" : "h-[50px] opacity-0"
          }`}
        >
          <Performance
            Svg={<IpsHandIcon />}
            field={"Interpersonal skills"}
            fieldScore={performanceFeedBack.interpersonalSkills.score}
            openFieldDetails={handleInterPersonal}
          />
          <Performance
            Svg={<DGChatIcon />}
            field={"Data gathering"}
            fieldScore={performanceFeedBack.dataGathering.score}
            openFieldDetails={handleDataGathering}
          />
          <Performance
            Svg={<DialogIcon />}
            field={"Management"}
            fieldScore={performanceFeedBack.dataGathering.score}
            openFieldDetails={handleManagement}
          />
          <Performance
            Svg={<CountDown width="16" height="16" viewBox="0 0 16 16" />}
            field={"Time"}
            time
            timeValue={performanceFeedBack.timetaken.time}
            openFieldDetails={() => {}}
          />
          <div className="relative w-full h-[100px] p-3 border rounded-xl text-xs flex flex-col">
            <textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              maxLength={maxChars}
              placeholder="What I need to work on..."
              className="w-full h-full text-[#767676] font-medium  bg-transparent border-none outline-none resize-none"
            />
            <div className=" text-right">
              <span className="text-[#767676] text-xs font-medium leading-none">
                {text.length}
              </span>
              <span className="text-[#767676] text-[10px] font-medium leading-[14px]">
                /{maxChars}
              </span>
            </div>
          </div>
        </div>
      </section>
      <Button
        colorScheme={"yellow"}
        extraStyles="font-bold leading-tight mt-8 mb-2 mx-auto"
        onClick={navigateToModules}
      >
        {"Return to modules"}
      </Button>
      <Button
        colorScheme={"white"}
        extraStyles="font-bold leading-tight  mx-auto"
        onClick={navigateToStation}
      >
        {"Try again"}
      </Button>
    </div>
  );
};

export default Result;
