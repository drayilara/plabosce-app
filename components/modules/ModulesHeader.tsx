import { ModulesCancelIcon } from "../icons/CancelIcon";

const ModulesHeader = () => {
  return (
    <div className="h-[66px] px-2 py-3 bg-[#0627ee] rounded-2xl flex items-center relative max-w-[700px] w-full mt-4">
      <ModulesLogo />
      <div className="grow shrink basis-0 flex-col justify-center items-center flex z-10">
        <h2 className="text-center text-white text-lg font-bold leading-tight">
          Modules
        </h2>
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
      {/* <ModulesCancelIcon /> */}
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

const ModulesLogo = () => (
  <svg
    width="47"
    height="48"
    viewBox="0 0 47 48"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <rect
      y="0.634995"
      width="46.73"
      height="46.73"
      rx="23.365"
      fill="#193AFF"
    />
    <path
      d="M35.0209 32.161L23.4689 38.666V33.598L30.6669 29.655L35.0209 32.161ZM35.8129 31.448V17.839L31.5839 20.271V29.016L35.8129 31.448ZM10.9009 32.161L22.4529 38.666V33.598L15.2549 29.655L10.9009 32.161ZM10.1089 31.448V17.839L14.3379 20.271V29.016L10.1089 31.448ZM10.6039 16.958L22.4529 10.286V15.187L14.8069 19.375L10.6039 16.958ZM35.3179 16.958L23.4689 10.286V15.187L31.1149 19.375L35.3179 16.958ZM22.4529 32.448L15.3539 28.557V20.854L22.4529 24.937V32.448ZM23.4689 32.448L30.5679 28.557V20.854L23.4689 24.937V32.448ZM15.8329 19.964L22.9629 16.063L30.0929 19.964L22.9629 24.063L15.8329 19.964Z"
      fill="white"
    />
  </svg>
);
