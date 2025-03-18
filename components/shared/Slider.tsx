"use client";
import Check from "../icons/Check";
const Slider = ({ options, selected, onClick, className = "" }) => {
  return (
    <div
      className={`w-full max-w-md overflow-x-auto flex gap-6 px-4 slider-scrollbar ${className}`}
    >
      {options.map((option, index) => (
        <div
          key={index}
          className="min-w-[187px] sm:min-w-[250px]"
          onClick={() => onClick(option)}
        >
          <div className="w-[187px] sm:w-[250px] h-44 p-3 bg-white rounded-[18px] border border-[#eeeeee] flex-col justify-start items-center gap-6 inline-flex">
            <div className="w-full flex justify-end">
              <div
                className={`w-4 h-4 flex items-center justify-center ${
                  selected?.id === index
                    ? "bg-[#0627ee]"
                    : "border border-[#EFEFEF]"
                } rounded-full`}
              >
                {selected?.id === index && <Check />}
              </div>
            </div>
            <div className="self-stretch h-10 flex-col justify-center items-center flex">
              <div className="self-stretch text-center text-[#0c0d00] text-sm font-bold">
                {option.title} {option.emoji}
              </div>
              <div className="self-stretch text-center text-[#767676] text-sm font-medium">
                {option.stats}
              </div>
            </div>
            <div className="self-stretch h-[46px] px-3 py-1.5 bg-[#f6f6f6] rounded-[9px] flex-col justify-start items-start gap-3 flex">
              <div className="self-stretch text-center text-[#767676] text-xs font-medium">
                {option.label}
              </div>
              <div className="self-stretch justify-between items-center inline-flex">
                {[...Array(3)].map((_, i) => (
                  <div
                    key={i}
                    className={`w-[42px] h-[5px] relative ${
                      i < index + 1 ? option.color : "bg-[#E5E5E5]"
                    } rounded-[48.61px]`}
                  ></div>
                ))}
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Slider;
