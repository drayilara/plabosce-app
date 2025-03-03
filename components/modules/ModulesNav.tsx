import PreviousIcon from "../icons/PreviousIcon";
import SearchIcon from "../icons/SearchIcon";

const ModulesNav = () => {
  return (
    <div className="h-9  w-full flex justify-center">
      <div className="w-full  max-w-5xl flex justify-between items-center">
        <div>
          <PreviousIcon />
        </div>
        <div className="text-center text-[#0c0d00] text-lg font-bold ">
          Modules
        </div>
        <div>
          <SearchIcon />
        </div>
      </div>
    </div>
  );
};

export default ModulesNav;
