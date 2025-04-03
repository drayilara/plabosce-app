import { CompletedCircle } from "../icons/ProgressCircle";
import RightArrow from "../icons/RightArrow";

const MocksCard = ({ mock, navigateToMock, navigateToResult }) => {
  return (
    <div
      onClick={() => navigateToMock(mock)}
      className="w-full h-[69px] px-4 py-3.5 bg-white rounded-2xl justify-between items-center flex cursor-pointer"
    >
      <div className="justify-start items-center gap-2.5  flex">
        <div className="flex items-center justify-center w-9 h-9 rounded-full bg-[#DAFC08]">
            {<ZapIcon />}
        </div>
        <div className="flex-col justify-center items-start gap-0.5 flex">
          <span className="text-[#0c0d00] text-sm font-medium  leading-tight capitalize">
            {mock.label}
          </span>

          {mock.completed && (
            <button onClick={(e) => navigateToResult(e, mock.id)} className="justify-start items-center flex">
              <div className="justify-start items-center gap-1 max-xsm:gap-0.5 flex">
                <AiIcon />
                <span className="text-[#767676] text-xs font-medium  leading-none max-xsm:text-[10px]">
                  View performance
                </span>
              </div>
              <RightArrow />
            </button>
          )
          }
        </div>
      </div>
      {mock.completed && (
        <div className="flex justify-center items-center gap-1">
          <CompletedCircle />
          <span className="text-center  text-[#00aa4b] text-xs max-xsm:text-[10px] font-medium leading-none">
            Complete
          </span>
        </div>
      )}
      {!mock.completed && (
        <div
          data-type="Not started"
          className=" px-1 py-0.5 bg-neutral-50 rounded-md outline outline-[0.50px] outline-offset-[-0.50px] outline-[#eeeeee] inline-flex justify-center items-center text-[#767676] text-xs  max-xsm:text-[10px] font-medium"
        >
          Not started
        </div>
      )}
    </div>
  );
};

export default MocksCard;

const AiIcon = () => {
  return (
    <svg
      width="14"
      height="15"
      viewBox="0 0 14 15"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M4.34684 2.08238C4.56545 1.52808 5.34992 1.52808 5.56853 2.08238L6.24598 3.80009C6.31273 3.96932 6.44668 4.10328 6.61591 4.17002L8.33363 4.84748C8.88792 5.06609 8.88792 5.85056 8.33363 6.06917L6.61591 6.74662C6.44668 6.81337 6.31273 6.94732 6.24598 7.11655L5.56853 8.83427C5.34991 9.38856 4.56545 9.38856 4.34684 8.83427L3.66938 7.11655C3.60264 6.94732 3.46868 6.81337 3.29945 6.74662L1.58174 6.06917C1.02744 5.85056 1.02744 5.06609 1.58174 4.84748L3.29945 4.17002C3.46868 4.10328 3.60264 3.96932 3.66938 3.80009L4.34684 2.08238Z"
        fill="#0627EE"
      />
      <path
        d="M9.87329 8.3118C9.99343 8.00719 10.4245 8.00719 10.5447 8.3118L11.0701 9.64396C11.1067 9.73696 11.1804 9.81058 11.2734 9.84726L12.6055 10.3727C12.9101 10.4928 12.9101 10.9239 12.6055 11.044L11.2734 11.5694C11.1804 11.6061 11.1067 11.6797 11.0701 11.7727L10.5447 13.1049C10.4245 13.4095 9.99343 13.4095 9.87329 13.1049L9.3479 11.7727C9.31122 11.6797 9.2376 11.6061 9.1446 11.5694L7.81244 11.044C7.50783 10.9239 7.50783 10.4928 7.81244 10.3727L9.1446 9.84726C9.2376 9.81058 9.31122 9.73696 9.3479 9.64396L9.87329 8.3118Z"
        fill="#0627EE"
      />
    </svg>
  );
};

const ZapIcon = () => {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 14 14" fill="none">
  <path d="M3.78635 6.0761L5.36116 3.9454C6.37912 2.56811 6.8881 1.87947 7.36297 2.025C7.83784 2.17052 7.83784 3.01514 7.83784 4.70438V4.86365C7.83784 5.47292 7.83784 5.77756 8.03252 5.96864L8.04282 5.97854C8.2417 6.16559 8.55876 6.16559 9.19288 6.16559C10.334 6.16559 10.9046 6.16559 11.0974 6.51167C11.1006 6.5174 11.1037 6.52318 11.1067 6.529C11.2888 6.88044 10.9584 7.32741 10.2977 8.22135L8.72286 10.352C7.70488 11.7293 7.1959 12.418 6.72102 12.2724C6.24615 12.1269 6.24616 11.2823 6.24619 9.59302L6.24619 9.43382C6.2462 8.82454 6.2462 8.5199 6.05153 8.32881L6.04123 8.31891C5.84235 8.13186 5.52528 8.13186 4.89115 8.13186C3.75002 8.13186 3.17945 8.13186 2.98662 7.78578C2.98343 7.78005 2.98032 7.77427 2.97731 7.76845C2.79528 7.41701 3.12563 6.97004 3.78635 6.0761Z" fill="#0C0D00"/>
</svg>
  )
}
