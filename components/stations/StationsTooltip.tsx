"use client";

import { Tooltip } from "react-tooltip";

const StationsToolTip = ({
  tooltipId = "lesson-tooltip",
  message = "Tap to begin",
}) => {
  return (
    <Tooltip
      id={tooltipId}
      place="top"
      className="!bg-[#0627ee] !text-white !text-xs !rounded-[100px] !px-2 !py-1"
    >
      {message}
    </Tooltip>
  );
};

export default StationsToolTip;
