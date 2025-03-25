import DashboardLayout from "@/layouts/DashboardLayout";
import PreviousIcon from "../icons/PreviousIcon";
import MocksCard from "./MocksCard";

const MockLists = ({
  handleNavigateBack,
  mocks,
  navigateToMock,
  navigateToResult,
}) => {
  return (
    <DashboardLayout navItemActive={"mocks"}>
      <div className="bg-[#f6f6f6]  w-full h-full flex flex-col">
        <div className="w-full bg-white  mb-4">
          <nav className="w-full p-6 lg:px-0 pb-3 justify-between items-center flex max-w-5xl mx-auto ">
            <div onClick={handleNavigateBack} className="cursor-pointer">
              <PreviousIcon />
            </div>

            <h3 className="text-center text-[#0c0d00] text-lg font-bold">
              Mocks
            </h3>

            <div className="w-9 h-9 "></div>
          </nav>
        </div>
        <div className="max-lg:px-6 pb-6 flex flex-col gap-3 max-w-5xl mx-auto w-full  overflow-y-scroll scrollbar-hide">
          {mocks.map((item, idx) => (
            <MocksCard
              key={idx}
              mock={item}
              navigateToMock={navigateToMock}
              navigateToResult={navigateToResult}
            />
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
};

export default MockLists;
