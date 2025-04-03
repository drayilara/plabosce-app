import ModulesNav from "./ModulesNav";
import ModuleStationCard from "./ModuleStationCard";

const ModuleStations = ({
  moduleId,
  stations,
  module,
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
    <div className="h-svh flex flex-col items-center  w-full bg-[#E5E5E5] ">
      <div className="p-6 pb-3 bg-white  w-full  flex flex-col lg:items-center">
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
        {!fieldPopulated ? (
          <div className="mt-6 w-full max-w-[700px]">
            <h3 className="text-[#0c0d00] text-[26px] font-bold mb-1.5 capitalize">
              {module}
            </h3>
            <p className="text-[#767676] text-xs font-medium  leading-none">
              {stations.length} stations available in {module}.
            </p>
          </div>
        ) : (
          <div className="mt-6 w-full max-w-[700px]">
            <h3 className="text-[#0c0d00] text-[26px] font-bold mb-1.5 capitalize">
              Search results
            </h3>
            <p className="text-[#767676] text-xs font-medium  leading-none">
              {stations.length} station found.
            </p>
          </div>
        )}
      </div>
      <section className="w-full bg-[#E5E5E5] ">
        <section className=" py-4 max-lg:px-6  w-full max-w-[700px] mx-auto flex flex-col gap-2">
          {stations.map((station) => (
            <ModuleStationCard
              key={station.id}
              station={station}
              moduleId={moduleId}
            />
          ))}
        </section>
      </section>
    </div>
  );
};

export default ModuleStations;
