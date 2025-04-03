import InProgressCircle, {
  CompletedCircle,
  NotStartedEllipse,
} from "../icons/ProgressCircle";
import _ from "lodash";

const ModulesCard = ({ module, onClick }) => {
  const progress =
    module.stats > 0 ? (module.completed / module.stats) * 100 : 0;
  console.log("progress: ", progress, `${module.completed}/${module.stats}`);
  return (
    <div
      className="h-[150px] p-4 bg-white rounded-3xl flex-col justify-between items-center flex cursor-pointer"
      onClick={() => onClick(module.moduleId)}
    >
      <div className=" ">
        <img
          src={`/assets/modules/${module.image}`}
          className="w-[24px] h-[24px] object-contain"
        />
      </div>

      <div className="self-stretch h-[39px] flex-col justify-center items-center gap-0.5 flex">
        <span className="text-center text-[#0c0d00] text-sm font-medium  leading-tight capitalize">
          {_.toUpper(module.module)}
        </span>
        <div className="self-stretch justify-center items-center gap-1.5 flex">
          <FlagIcon />
          <span className="text-center text-[#767676] text-xs font-medium  leading-none">
            {module.stats} stations
          </span>
        </div>
      </div>

      {module.status.toLowerCase() === "not started" ? (
        <div className="h-[17px] justify-center items-center gap-1.5 flex">
          <NotStartedEllipse />
          <span className="text-center text-[#767676] text-xs font-medium font-['Inter'] leading-none">
            Not Started
          </span>
        </div>
      ) : module.status.toLowerCase() === "in-progress" ? (
        <div className="h-[17px] justify-center items-center gap-1.5 flex">
          <InProgressCircle progress={progress} />
          <span className="text-center text-[#ea7100] text-xs font-medium font-['Inter'] leading-none">
            In Progress
          </span>
        </div>
      ) : module.status.toLowerCase() === "complete" ? (
        <div className="h-[17px] justify-center items-center gap-1.5 flex">
          <CompletedCircle />
          <span className="text-center text-[#00aa4b] text-xs font-medium font-['Inter'] leading-none">
            Complete
          </span>
        </div>
      ) : null}
    </div>
  );
};

export default ModulesCard;

const FlagIcon = () => {
  return (
    <div data-svg-wrapper className="relative">
      <svg
        width="14"
        height="15"
        viewBox="0 0 14 15"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <g clipPath="url(#clip0_257_127)">
          <path
            d="M0.875 1.375V14.5H2.625V9.25H6.125L7.875 11H13.125V3.125H7.875L6.125 1.375H0.875Z"
            fill="#0627EE"
          />
        </g>
        <defs>
          <clipPath id="clip0_257_127">
            <rect
              width="14"
              height="14"
              fill="white"
              transform="translate(0 0.5)"
            />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
};
