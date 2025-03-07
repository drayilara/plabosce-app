const FindingsButton = ({ onClick, Svg, title, findingsCount }) => {
  return (
    <div
      className="xsm:min-w-[157.50px] w-full h-[41px] p-3 bg-white rounded-xl justify-between items-center flex cursor-pointer"
      onClick={onClick}
    >
      <div className="justify-start items-center gap-2 flex">
        <Svg />
        <div className="text-[#0c0d00] text-xs font-medium font-['Inter'] leading-none">
          {title}
        </div>
      </div>
      <div className="text-[#767676] text-xs font-medium font-['Inter'] leading-none">
        {findingsCount}
      </div>
    </div>
  );
};

export default FindingsButton;
