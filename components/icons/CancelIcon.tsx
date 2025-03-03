const CancelIcon = () => {
  return (
    <div data-svg-wrapper className="transition-all duration-300 ">
      <svg
        width="28"
        height="29"
        viewBox="0 0 28 29"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <rect y="0.5" width="28" height="28" rx="14" fill="#F6F6F6" />
        <path
          d="M19 20L9 10M19 10L9 20"
          stroke="#0627EE"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
};

export default CancelIcon;

export const ModulesCancelIcon = () => {
  return (
    <div data-svg-wrapper>
      <svg
        width="38"
        height="38"
        viewBox="0 0 38 38"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <rect x="5" y="5.5" width="28" height="28" rx="14" fill="#193AFF" />
        <path
          d="M23.375 24.375L14.625 15.625M23.375 15.625L14.625 24.375"
          stroke="white"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
};
