const StationIcon = () => {
  return (
    <div data-svg-wrapper className="relative">
      <svg
        width="40"
        height="41"
        viewBox="0 0 40 41"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <rect width="32" height="32" rx="16" fill="#F6F6F6" />
        <rect
          x="16.75"
          y="17.75"
          width="22.5"
          height="22.5"
          rx="11.25"
          fill="#F6F6F6"
        />
        <rect
          x="16.75"
          y="17.75"
          width="22.5"
          height="22.5"
          rx="11.25"
          stroke="white"
          strokeWidth="1.5"
        />
      </svg>
    </div>
  );
};

export default StationIcon;
