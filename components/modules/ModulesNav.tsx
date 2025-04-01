import PreviousIcon from "../icons/PreviousIcon";

const ModulesNav = ({
  activeSearch,
  setActiveSearch,
  fieldPopulated,
  setFieldPopulated,
  startSearch,
  handleSearch,
  cancelSearch,
  searchQuery,
  handleNavigateBack,
}) => {
  return (
    <div className="h-9 w-full flex justify-center">
      <div className="w-full max-w-[700px] flex justify-between items-center gap-2">
        <div onClick={handleNavigateBack} className="cursor-pointer">
          <PreviousIcon />
        </div>

        {/* Search Box with Sliding Animation */}
        <div
          className={`h-9 border border-[#EFEFEF] flex rounded-full justify-center items-center bg-white overflow-hidden transition-all duration-300 gap-2 ${
            activeSearch ? "w-full px-3" : "w-9"
          }`}
        >
          <button onClick={startSearch}>
            <Search />
          </button>

          <input
            placeholder="Search..."
            className={`border-none h-full outline-none placeholder:text-[#767676] font-medium text-sm text-[#0c0d00] transition-all duration-300 ${
              activeSearch
                ? "w-full opacity-100 translate-x-0"
                : "w-0 opacity-0 translate-x-[-20px] hidden"
            }`}
            onChange={(e) => handleSearch(e)}
            value={searchQuery}
          />

          {fieldPopulated && (
            <button onClick={cancelSearch}>
              <Cancel />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default ModulesNav;

const Search = () => {
  return (
    <div data-svg-wrapper className="relative">
      <svg
        width="20"
        height="20"
        viewBox="0 0 20 20"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M13.2071 11.7929C12.8166 11.4024 12.1834 11.4024 11.7929 11.7929C11.4024 12.1834 11.4024 12.8166 11.7929 13.2071L13.2071 11.7929ZM16.7929 18.2071C17.1834 18.5976 17.8166 18.5976 18.2071 18.2071C18.5976 17.8166 18.5976 17.1834 18.2071 16.7929L16.7929 18.2071ZM8.33333 13.1667C5.66396 13.1667 3.5 11.0027 3.5 8.33333H1.5C1.5 12.1073 4.55939 15.1667 8.33333 15.1667V13.1667ZM3.5 8.33333C3.5 5.66396 5.66396 3.5 8.33333 3.5V1.5C4.55939 1.5 1.5 4.55939 1.5 8.33333H3.5ZM8.33333 3.5C11.0027 3.5 13.1667 5.66396 13.1667 8.33333H15.1667C15.1667 4.55939 12.1073 1.5 8.33333 1.5V3.5ZM13.1667 8.33333C13.1667 11.0027 11.0027 13.1667 8.33333 13.1667V15.1667C12.1073 15.1667 15.1667 12.1073 15.1667 8.33333H13.1667ZM11.7929 13.2071L16.7929 18.2071L18.2071 16.7929L13.2071 11.7929L11.7929 13.2071Z"
          fill="#777777"
        />
      </svg>
    </div>
  );
};

const Cancel = () => {
  return (
    <div data-svg-wrapper className="relative">
      <svg
        width="20"
        height="20"
        viewBox="0 0 20 20"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M15 15L5 5M15 5L5 15"
          stroke="#777777"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
};
