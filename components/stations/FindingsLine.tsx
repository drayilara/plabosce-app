import { useState } from "react";
import DownArrow from "../icons/DownArrow";

const FindingsLine = ({ showFindings, openFindings }) => {
  return (
    <div className="h-[40px] justify-center items-center flex mt-5 pb-5">
      <div className="grow shrink basis-0 h-[0px] border border-[#eeeeee]"></div>
      <div className="pl-2 pr-1 py-1 bg-white rounded-[100px] border border-[#eeeeee] justify-center items-center flex">
        <span className="text-center text-[#767676] text-xs font-medium leading-none">
          Findings
        </span>
        <button
          onClick={openFindings}
          className={`transition-transform duration-300 ${
            showFindings ? "rotate-180" : ""
          }`}
        >
          {" "}
          <DownArrow />
        </button>
      </div>
      <div className="grow shrink basis-0 h-[0px] border border-[#eeeeee]"></div>
    </div>
  );
};

export default FindingsLine;
