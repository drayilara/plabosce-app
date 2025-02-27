import WarningIcon from "@/app/components/icons/WarninIcon";

const ErrorDialog = () => {
  return (
    <div className="max-w-md w-full h-10 flex-col justify-center items-center flex mt-2">
      <div data-svg-wrapper>
        <svg
          width="11"
          height="10"
          viewBox="0 0 11 10"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M4.7302 1.33333C5.07234 0.740741 5.92767 0.740741 6.2698 1.33333L10.5037 8.66667C10.8458 9.25926 10.4182 10 9.73391 10H1.2661C0.581836 10 0.154168 9.25926 0.496302 8.66667L4.7302 1.33333Z"
            fill="#FF5630"
          />
        </svg>
      </div>
      <div className="w-full h-8 px-2 py-1.5 bg-[#ff5630] rounded-xl justify-start items-center gap-2.5 inline-flex">
        <WarningIcon />
        <span className="text-white text-xs font-bold ">
          Email is invalid. Try again
        </span>
      </div>
    </div>
  );
};

export default ErrorDialog;
