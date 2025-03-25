const CountDown = ({ timeLeft, openDateModal, examDate, isTodayExamDate }) => {
  const isValidDate =
    examDate && !isNaN(new Date(`${examDate}T00:00:00`).getTime());

  const date = isValidDate ? new Date(`${examDate}T00:00:00`) : null;

  const formattedDate = date
    ? date.toLocaleDateString("en-US", { month: "short", day: "numeric" })
    : "";

  return (
    <div className="self-stretch p-3 relative bg-[#0627ee] rounded-2xl flex flex-col justify-center items-center gap-4 overflow-hidden">
      <BackgroundSvg />
      <div className="w-full text-center flex justify-between z-10">
        <div className="flex-1 flex flex-col justify-center items-center gap-0.5">
          <span className="text-white text-opacity-70 text-[10px] font-medium  leading-[14px]">
            Upcoming Exam
          </span>
          <span className="text-white text-sm font-bold  leading-tight">
            {isTodayExamDate ? "It’s Today!" : formattedDate}
          </span>
        </div>
        <EditButton onClick={openDateModal} />
      </div>
      <div className="self-stretch flex justify-center items-center gap-4 z-10">
        <CountDownBox time={timeLeft.days} duration="days" />
        <CountDownBox time={timeLeft.hours} duration="hours" />
        <CountDownBox time={timeLeft.minutes} duration="minutes" />
      </div>
      {isTodayExamDate && (
        <div className="flex justify-center items-center gap-1.5">
          <HandShake />
          <div className="text-center  text-white text-xs font-medium leading-none">
            Break a leg today, you got this.
          </div>
        </div>
      )}
    </div>
  );
};

export default CountDown;

const BackgroundSvg = () => (
  <>
    <div data-svg-wrapper className="absolute left-0 top-0 z-0">
      <svg
        width="59"
        height="45"
        viewBox="0 0 59 45"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path d="M59 44.25L20 -6.25H-22L59 44.25Z" fill="#193AFF" />
      </svg>
    </div>
    <div data-svg-wrapper className="absolute right-0 bottom-0">
      <svg
        width="81"
        height="21"
        viewBox="0 0 81 21"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path d="M0 0.75L39 51.25H81L0 0.75Z" fill="#193AFF" />
      </svg>
    </div>
  </>
);

const EditButton = ({ onClick }) => (
  <svg
    width="32"
    height="32"
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="absolute right-[12px] cursor-pointer"
    onClick={onClick}
  >
    <rect width="32" height="32" rx="16" fill="white" fillOpacity="0.1" />
    <path
      d="M10 22.5H9.25C9.25 22.6989 9.32902 22.8897 9.46967 23.0303C9.61032 23.171 9.80109 23.25 10 23.25L10 22.5ZM10 19.5L9.46967 18.9697C9.32902 19.1103 9.25 19.3011 9.25 19.5H10ZM18.1515 11.3485L17.6211 10.8182L17.6211 10.8182L18.1515 11.3485ZM19.8485 11.3485L19.3182 11.8788V11.8788L19.8485 11.3485ZM21.1515 12.6514L21.6818 12.1211L21.1515 12.6514ZM21.1515 14.3485L20.6211 13.8182V13.8182L21.1515 14.3485ZM13 22.5L13 23.25C13.1989 23.25 13.3897 23.171 13.5303 23.0303L13 22.5ZM21.6526 13.2682L22.3659 13.0365V13.0365L21.6526 13.2682ZM21.6526 13.7317L20.9394 13.5L21.6526 13.7317ZM18.7683 10.8473L18.5365 10.1341L18.7683 10.8473ZM19.2318 10.8473L19.4636 10.1341L19.2318 10.8473ZM16.5303 12.9697C16.2374 12.6768 15.7626 12.6768 15.4697 12.9697C15.1768 13.2626 15.1768 13.7374 15.4697 14.0303L16.5303 12.9697ZM18.4697 17.0303C18.7626 17.3232 19.2374 17.3232 19.5303 17.0303C19.8232 16.7374 19.8232 16.2626 19.5303 15.9697L18.4697 17.0303ZM10.75 22.5V19.5H9.25V22.5H10.75ZM10.5303 20.0303L18.6818 11.8788L17.6211 10.8182L9.46967 18.9697L10.5303 20.0303ZM19.3182 11.8788L20.6211 13.1818L21.6818 12.1211L20.3788 10.8182L19.3182 11.8788ZM20.6211 13.8182L12.4697 21.9696L13.5303 23.0303L21.6818 14.8788L20.6211 13.8182ZM13 21.75L10 21.75L10 23.25L13 23.25L13 21.75ZM20.6211 13.1818C20.7784 13.339 20.864 13.4255 20.9208 13.4924C20.9719 13.5526 20.9543 13.5461 20.9394 13.5L22.3659 13.0365C22.2953 12.8192 22.1756 12.6528 22.0643 12.5216C21.9587 12.3972 21.8215 12.2609 21.6818 12.1211L20.6211 13.1818ZM21.6818 14.8788C21.8216 14.7391 21.9587 14.6028 22.0643 14.4783C22.1757 14.3472 22.2953 14.1808 22.3659 13.9635L20.9394 13.5C20.9543 13.4539 20.9719 13.4474 20.9208 13.5076C20.864 13.5745 20.7784 13.6609 20.6211 13.8182L21.6818 14.8788ZM20.9394 13.5L20.9394 13.5L22.3659 13.9635C22.4638 13.6622 22.4638 13.3377 22.3659 13.0365L20.9394 13.5ZM18.6818 11.8788C18.839 11.7216 18.9255 11.636 18.9924 11.5792C19.0526 11.5281 19.046 11.5457 19 11.5606L18.5365 10.1341C18.3192 10.2047 18.1528 10.3243 18.0217 10.4356C17.8972 10.5413 17.7609 10.6784 17.6211 10.8182L18.6818 11.8788ZM20.3788 10.8182C20.2391 10.6785 20.1028 10.5413 19.9784 10.4357C19.8473 10.3244 19.6809 10.2047 19.4636 10.1341L19 11.5606C18.954 11.5457 18.9474 11.528 19.0076 11.5791C19.0745 11.6359 19.1609 11.7215 19.3182 11.8788L20.3788 10.8182ZM19 11.5606H19L19.4636 10.1341C19.1623 10.0362 18.8378 10.0362 18.5365 10.1341L19 11.5606ZM15.4697 14.0303L18.4697 17.0303L19.5303 15.9697L16.5303 12.9697L15.4697 14.0303Z"
      fill="white"
    />
  </svg>
);

const CountDownBox = ({ time, duration = "days" }) => (
  <div className="flex-1 flex flex-col justify-center items-center gap-0.5">
    <div className="self-stretch flex  items-start gap-0.5">
      {String(time)
        .padStart(2, "0")
        .split("")
        .map((value, idx) => (
          <span
            key={idx}
            className="flex-1 px-3 py-1.5 bg-white bg-opacity-10 rounded text-center  text-white text-base font-bold  leading-snug "
          >
            {value}
          </span>
        ))}
    </div>
    <span className="text-center  text-white text-opacity-70 text-[10px] font-medium  leading-[14px]">
      {duration}
    </span>
  </div>
);

const HandShake = () => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 18 18"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M3.31167 13.3943C3.58004 13.2378 3.92445 13.3285 4.08095 13.5968C4.70109 14.6603 5.64916 15.4645 6.81832 15.9863C7.10201 16.1129 7.22934 16.4456 7.10273 16.7292C6.97611 17.0129 6.6435 17.1403 6.35981 17.0136C5.00118 16.4073 3.86133 15.4535 3.10911 14.1635C2.95262 13.8952 3.04331 13.5508 3.31167 13.3943Z"
      fill="white"
    />
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M14.1807 2.94145C13.4202 2.16485 12.3358 1.87839 11.2741 2.18047C10.9753 2.26549 10.6642 2.09219 10.5791 1.79339C10.4941 1.49459 10.6674 1.18344 10.9662 1.09842C12.4199 0.684804 13.9322 1.0797 14.9845 2.15438C15.2018 2.37634 15.1981 2.73248 14.9761 2.94983C14.7541 3.16717 14.398 3.16342 14.1807 2.94145Z"
      fill="white"
    />
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M8.39393 2.48129C8.23339 2.20598 7.76553 2.03902 7.29028 2.31064C6.81676 2.58126 6.73348 3.05829 6.89123 3.3288L8.78547 6.57714C8.94197 6.84551 8.85128 7.18992 8.58291 7.34642C8.31455 7.50291 7.97013 7.41222 7.81364 7.14386L5.28798 2.81274C5.12744 2.53743 4.65958 2.37047 4.18432 2.64208C3.71081 2.9127 3.62753 3.38973 3.78528 3.66025L6.62664 8.53276C6.78313 8.80112 6.69245 9.14554 6.42408 9.30203C6.15572 9.45853 5.8113 9.36784 5.65481 9.09947L4.39198 6.93392C4.23144 6.65861 3.76358 6.49165 3.28832 6.76326C2.81481 7.03388 2.73152 7.51091 2.88927 7.78143L5.73064 12.6539C6.93734 14.7232 9.91511 15.3948 12.4403 13.9516C14.9638 12.5094 15.8609 9.62827 14.657 7.56374L12.7627 4.3154C12.6022 4.0401 12.1343 3.87313 11.6591 4.14475C11.1855 4.41537 11.1023 4.8924 11.26 5.16291L12.5228 7.32847C12.5984 7.45808 12.6191 7.61251 12.5802 7.75743C12.5414 7.90235 12.4463 8.02575 12.316 8.1002C11.1592 8.76135 10.8047 10.0397 11.3111 10.9083C11.4676 11.1766 11.3769 11.521 11.1086 11.6775C10.8402 11.834 10.4958 11.7433 10.3393 11.475C9.65475 10.3011 9.93135 8.88761 10.8155 7.88854C11.0627 7.60924 11.1473 7.20297 10.9595 6.88078L8.39393 2.48129Z"
      fill="white"
    />
  </svg>
);
