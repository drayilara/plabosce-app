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
    <button
      onClick={openFieldDetails}
      className="group self-stretch w-full min-h-11 p-3 bg-white rounded-2xl border border-gray-200 flex justify-between items-center cursor-pointer transition-colors duration-150 hover:bg-gray-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2"
    >
      <div className="flex-1 flex justify-between items-center">
        {/* Left Section: Icon and Field Name */}
        <div className="flex-1 flex justify-start items-center gap-2">
          {Svg}
          <span className="flex-1 text-left text-gray-500 text-xs font-medium leading-none">
            {field}
          </span>
        </div>

        {/* Right Section: Conditionally renders Time or Score/Details */}
        {time ? (
            <span className="text-black text-sm font-medium pr-2">
              {timeValue}
            </span>
        ) : (
            <div className="flex items-center">
                {/* Score */}
                <div className="text-right">
                  <span className="text-black text-sm font-medium leading-tight">
                    {fieldScore}
                  </span>
                  <span className="text-gray-500 text-xs font-medium leading-none">
                    /4
                  </span>
                </div>

                {/* Vertical Divider */}
                <div className="h-5 w-px bg-gray-200 mx-3"></div>

                {/* Details Call to Action */}
                <div className="flex items-center gap-1 text-gray-500 group-hover:text-blue-600 transition-colors duration-150">
                    <span className="text-xs font-semibold leading-none hidden sm:inline">
                      Details
                    </span>
                    <div className="transition-transform duration-200 ease-in-out group-hover:translate-x-1">
                      <RightArrow />
                    </div>
                </div>
            </div>
        )}
      </div>
    </button>
  );
};

export default Performance;
