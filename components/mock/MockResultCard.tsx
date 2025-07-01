import FlagIcon from "../icons/FlagIcon";
import RightArrow from "../icons/RightArrow";

const MockResultCard = ({ mockResult, navigateToResult }) => {
  return (
    <div
      className=" p-3 bg-white rounded-2xl outline outline-1 outline-offset-[-1px] outline-[#eeeeee] flex justify-between items-center cursor-pointer"
      onClick={() => navigateToResult(mockResult.id, mockResult.stationId)}
    >
      <div className="flex-1 flex justify-between items-center text-[#767676] ">
        <div className="flex justify-start items-center gap-2">
          <FlagIcon />
          <span className=" text-xs font-medium  leading-none">
            {mockResult.station}
          </span>
        </div>
        <div className="flex  items-center gap-2">
          <div>
            <span className="text-[#0c0d00] text-sm font-medium  leading-tight">
              {mockResult.score}
            </span>
            <span className=" text-xs font-medium  leading-none">/12</span>
          </div>
          <div className="w-[3px] h-[3px] bg-[#767676] rounded-full" />
          <div className="text-right  text-[#0c0d00] text-xs font-medium leading-none uppercase">
            {mockResult.grade}
          </div>
          <RightArrow />
        </div>
      </div>
    </div>
  );
};

export default MockResultCard;
