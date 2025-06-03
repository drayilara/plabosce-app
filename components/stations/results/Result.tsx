import ScoreIndicator from "./ScoreIndicator";
import Divider from "@/components/shared/Divider";
import Performance from "./Performance";
import IpsHandIcon, {
  DGChatIcon,
  DialogIcon,
} from "@/components/icons/PerformanceIcons";
import CountDown from "@/components/icons/Countdown";
import Button from "@/components/shared/Button";
import _ from "lodash";
import { useRouter } from "next/navigation";

const Result = ({
  station,
  module,
  score,
  performanceFeedBack,
  navigateToSpecificModule,
  text,
  setText,
  showPerformance,
  togglePerfomance,
  navigateToStation,
  handleInterPersonal,
  handleDataGathering,
  handleManagement,
  handleUpdateText,
  knowledge,
  handleShowKnowledge,
}) => {
  const maxChars = 500;

  console.log("knowledge: ", knowledge)

  const router = useRouter();
  return (
    <div className=" bg-white bg-[url('/assets/celebration.svg')] bg-contain bg-no-repeat p-6 ">
      <section className="flex justify-between items-center mb-[45px] w-full mx-auto">
        <button onClick={navigateToSpecificModule}>
          <BackIcon />
        </button>
        <h3 className="text-[#0c0d00] text-xl font-bold">Results</h3>
        <div className="w-9 h-9"></div>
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
      <section className="my-8 w-full max-w-[700px] mx-auto">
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
            fieldScore={performanceFeedBack.management.score}
            openFieldDetails={handleManagement}
          />
          <Performance
            Svg={<CountDown width="16" height="16" viewBox="0 0 16 16" />}
            field={"Time spent"}
            time
            timeValue={performanceFeedBack.timetaken.time}
            openFieldDetails={() => {}}
          />

          <h3 className="mt-2">Add a note here</h3>
          <div className="relative w-full h-[100px] p-3 border rounded-xl text-xs flex flex-col">
            <textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              maxLength={maxChars}
              placeholder="What I need to work on..."
              className="w-full h-full text-[#767676] font-medium  bg-transparent border-none outline-none resize-none"
            />
            <div className=" text-right">
              <button
                onClick={handleUpdateText}
                className="text-sm text text-[#0c0d00] bg-elements-accent rounded-md px-2 py-1"
              >
                Submit note
              </button>
            </div>
          </div>
        </div>
      </section>
      {knowledge && (
        <Button
          colorScheme={"yellow"}
          extraStyles="font-bold leading-tight mt-8 mb-2 mx-auto"
          onClick={handleShowKnowledge}
        >
          Learn this station
        </Button>
      )}
      <Button
        colorScheme={"light"}
        extraStyles="font-bold leading-tight  mx-auto"
        onClick={navigateToStation}
      >
        {"Retry this station"}
      </Button>
    </div>
  );
};

const BackIcon = () => {
  return (
    <svg
      width="36"
      height="36"
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect x="0.5" y="0.5" width="35" height="35" rx="17.5" fill="white" />
      <rect x="0.5" y="0.5" width="35" height="35" rx="17.5" stroke="#EFEFEF" />
      <path
        d="M24.5625 18.6429L11.4375 18.6429M11.4375 18.6429L17.0625 24.2679M11.4375 18.6429L17.0625 13.0179"
        stroke="#777777"
        strokeWidth="2.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

export default Result;
