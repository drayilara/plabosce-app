import DashboardLayout from "@/layouts/DashboardLayout";
import { ModulesCancelIcon } from "../icons/CancelIcon";
import ModulesCard from "./ModulesCard";
import ModulesHeader from "./ModulesHeader";
import ModulesNav from "./ModulesNav";

const Modules = ({
  modules,
  activeSearch,
  setActiveSearch,
  fieldPopulated,
  setFieldPopulated,
  startSearch,
  handleSearch,
  cancelSearch,
  searchQuery,
  onClick,
  handleNavigateBack,
}) => {
  return (
    <DashboardLayout navItemActive={"modules"}>
      <div className=" flex flex-col items-center  w-full bg-[#E5E5E5] ">
        <div className="p-6 bg-white  w-full  flex flex-col items-center ">
          <ModulesNav
            activeSearch={activeSearch}
            setActiveSearch={setActiveSearch}
            fieldPopulated={fieldPopulated}
            setFieldPopulated={setFieldPopulated}
            startSearch={startSearch}
            handleSearch={handleSearch}
            cancelSearch={cancelSearch}
            searchQuery={searchQuery}
            handleNavigateBack={handleNavigateBack}
          />
          <ModulesHeader />
        </div>
        <section className="w-full bg-[#E5E5E5]">
          <section className="my-3 max-lg:px-6  grid grid-cols-2 gap-3 md:grid-cols-3 w-full max-w-5xl mx-auto">
            {modules.map((module, index) => (
              <ModulesCard key={index} module={module} onClick={onClick} />
            ))}
          </section>
        </section>
      </div>
    </DashboardLayout>
  );
};

export default Modules;
