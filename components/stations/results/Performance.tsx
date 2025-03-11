import RightArrow from "@/components/icons/RightArrow";

const Performance = ({
  Svg,
  field,
  fieldScore = "",
  time = false,
  timeValue = "",
  openFieldDetails,
}) => {
  return (
    <div
      className="self-stretch h-11 p-3 bg-white rounded-2xl border border-[#eeeeee] flex justify-between items-center cursor-pointer"
      onClick={openFieldDetails}
    >
      <div className="flex-1 flex justify-between items-center">
        <div className="flex-1 flex justify-start items-center gap-2">
          {Svg}
          <span className="flex-1 justify-start text-[#767676] text-xs font-medium  leading-none">
            {field}
          </span>
        </div>
        {time ? (
          <span className="text-[#0c0d00] text-xs font-medium">
            {timeValue}
          </span>
        ) : (
          <div className="flex justify-start items-center ">
            <div className="text-right justify-start">
              <span className="text-[#0c0d00] text-sm font-medium  leading-tight">
                {fieldScore}
              </span>
              <span className="text-[#767676] text-xs font-medium  leading-none">
                /4
              </span>
            </div>
            <button>
              <RightArrow />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Performance;
