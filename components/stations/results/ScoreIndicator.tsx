import ResultMaker from "@/components/icons/ResultMaker";

const ScoreIndicator = ({ score }) => {
  const totalBoxes = 12; // Total divisions in the bar
  const boxWidth = 100 / totalBoxes; // Percentage width per box
  const markerPosition = (score - 1) * boxWidth + boxWidth / 2; // Position marker at center of selected box

  return (
    <div className="flex flex-col items-center w-full mt-4">
      {/* Score Marker */}
      <div className="relative w-full max-w-lg h-[21px]">
        <div
          className="absolute top-0 transform -translate-x-1/2"
          style={{ left: `${markerPosition}%` }}
        >
          <ResultMaker
            fill={
              score <= 3
                ? "#E23A5D"
                : score <= 6
                ? "#563CD4"
                : score <= 9
                ? "#1278F4"
                : "#00AA4B"
            }
          />
        </div>
      </div>

      {/* Score Bar */}
      <div className="flex w-full max-w-lg gap-1  rounded-md overflow-hidden">
        {[...Array(totalBoxes)].map((_, index) => (
          <div
            key={index}
            className={`h-2 flex-1  ${
              index < 3
                ? "bg-[#E23A5D]"
                : index < 6
                ? "bg-[#563CD4]"
                : index < 9
                ? "bg-[#1278F4]"
                : "bg-[#00AA4B]"
            } last:border-r-0`}
          ></div>
        ))}
      </div>

      {/* Labels */}
      <div className="grid grid-cols-4 w-full max-w-lg text-[10px] text-[#A2A2A2] mt-3">
        <span
          className={`col-span-1 text-start ${
            score <= 3 ? "font-medium text-[#0C0D00] " : ""
          }`}
        >
          Needs Work
        </span>
        <span
          className={`col-span-1 text-center ${
            score > 3 && score <= 6 ? "font-medium text-[#0C0D00] " : ""
          }`}
        >
          Average
        </span>
        <span
          className={`col-span-1 text-center ${
            score > 6 && score <= 9 ? "font-medium text-[#0C0D00] " : ""
          }`}
        >
          Good
        </span>
        <span
          className={`col-span-1 text-end ${
            score > 9 ? "font-medium text-[#0C0D00] " : ""
          }`}
        >
          Excellent
        </span>
      </div>
    </div>
  );
};

export default ScoreIndicator;
