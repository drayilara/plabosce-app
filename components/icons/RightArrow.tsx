const RightArrow = ({
  width = "14",
  height = "15",
  viewBox = "0 0 14 15",
  d = "M5.8335 5.16666L8.16683 7.49999L5.8335 9.83332",
}) => {
  return (
    <div data-svg-wrapper className="relative">
      <svg
        width={width}
        height={height}
        viewBox={viewBox}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d={d}
          stroke="#777777"
          strokeWidth="1.16667"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
};

export default RightArrow;
