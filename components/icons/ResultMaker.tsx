const ResultMaker = ({ fill = "#563CD4" }) => {
  return (
    <div data-svg-wrapper>
      <svg
        width="12"
        height="16"
        viewBox="0 0 12 16"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M5.88231 15.3846C6.04022 15.6581 6.43499 15.6581 6.5929 15.3846L10.8564 8C12.9092 4.44444 10.3432 0 6.2376 0C2.132 0 -0.433998 4.44445 1.6188 8L5.88231 15.3846Z"
          fill={fill}
        />
      </svg>
    </div>
  );
};

export default ResultMaker;
