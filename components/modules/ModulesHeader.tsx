import { ModulesCancelIcon } from "../icons/CancelIcon";

const ModulesHeader = () => {
  return (
    <div className="h-[66px] px-2 py-3 bg-[#0627ee] rounded-2xl justify-between items-center flex relative max-w-5xl w-full mt-4">
      <CloudIcon />
      <div className="grow shrink basis-0 flex-col justify-center items-center flex z-10">
        <span className="text-center text-white text-sm font-bold  leading-tight">
          Modules
        </span>
        <span className="text-center text-white/70 text-xs font-medium  leading-none">
          We add new modules every week.
        </span>
      </div>
      <div data-svg-wrapper className="absolute left-[18px] bottom-0">
        <svg
          width="81"
          height="39"
          viewBox="0 0 81 39"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M81 0.75L42 51.25H0L81 0.75Z" fill="#193AFF" />
        </svg>
      </div>
      <div data-svg-wrapper className="absolute right-0 top-0">
        <svg
          width="81"
          height="29"
          viewBox="0 0 81 29"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M0 28.25L39 -22.25H81L0 28.25Z" fill="#193AFF" />
        </svg>
      </div>
      <ModulesCancelIcon />
    </div>
  );
};

export default ModulesHeader;

const CloudIcon = () => {
  return (
    <div data-svg-wrapper className="relative">
      <svg
        width="46"
        height="42"
        viewBox="0 0 46 42"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <rect
          x="19.8408"
          y="0.75"
          width="25.2273"
          height="25.2273"
          rx="12.6136"
          fill="#F6F6F6"
        />
        <rect
          x="19.8408"
          y="0.75"
          width="25.2273"
          height="25.2273"
          rx="12.6136"
          stroke="white"
          strokeWidth="1.5"
        />
        <rect
          x="0.75"
          y="5.52272"
          width="25.2273"
          height="25.2273"
          rx="12.6136"
          fill="#F6F6F6"
        />
        <rect
          x="0.75"
          y="5.52272"
          width="25.2273"
          height="25.2273"
          rx="12.6136"
          stroke="white"
          strokeWidth="1.5"
        />
        <rect
          x="14.1138"
          y="16.0227"
          width="25.2273"
          height="25.2273"
          rx="12.6136"
          fill="#F6F6F6"
        />
        <rect
          x="14.1138"
          y="16.0227"
          width="25.2273"
          height="25.2273"
          rx="12.6136"
          stroke="white"
          strokeWidth="1.5"
        />
      </svg>
    </div>
  );
};
