import ModulesNav from "./ModulesNav";
import ModuleStationCard from "./ModuleStationCard";
import { Shuffle, ChevronRight } from "lucide-react";
import {useState} from "react"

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
  generateRandomStation,
  visibleDiagnosisId,
  handleToggleDiagnosis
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
          <RandomCondition onClick={generateRandomStation} module={module}/>
          {stations.map((station) => (
            <ModuleStationCard
              key={station.id}
              station={station}
              moduleId={moduleId}
              isDiagnosisVisible={visibleDiagnosisId === station.id}
              onToggleDiagnosis={() => handleToggleDiagnosis(station.id)}
            />
          ))}
        </section>
      </section>
    </div>
  );
};

export default ModuleStations;


const RandomCondition = ({ onClick, module }) => {
  const [showTooltip, setShowTooltip] = useState(false);

  return (
    <div
      onClick={onClick}
      className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 hover:shadow-md transition-shadow duration-200 cursor-pointer group mb-4"
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0">
            <Shuffle size={16} className="text-white" />
          </div>
          <div className="flex flex-col">
            <div className="flex items-center gap-2 relative">
              <h3 className="text-gray-900 font-medium text-base leading-tight">
                Practice Random Case
              </h3>
              <div
                className="w-4 h-4 flex items-center justify-center cursor-help z-10 relative"
                onClick={(e) => {
                  e.stopPropagation();
                  setShowTooltip(!showTooltip);
                }}
              >
                <div className="w-3 h-3 rounded-full bg-gray-400 hover:bg-blue-600 transition-colors flex items-center justify-center">
                  <span className="text-white text-xs font-bold">?</span>
                </div>
              </div>

              {/* Tooltip */}
              {showTooltip && (
                <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 w-48 p-3 bg-white border border-gray-200 rounded-lg shadow-lg text-xs text-gray-700 z-20">
                  <div className="font-medium mb-1">Random Case Practice</div>
                  <div>{`Randomly picks a case from ${module}, topic and diagnosis remain hidden until you complete the station.`}</div>
                  <div className="absolute top-full left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-2 h-2 bg-white border-r border-b border-gray-200 rotate-45"></div>
                </div>
              )}
            </div>
            <div className="flex items-center gap-1 mt-0.5">
              <span className="text-blue-600 text-sm font-medium">
                Go to a random station in {module}
              </span>
              <ChevronRight
                size={14}
                className="text-blue-600 group-hover:translate-x-0.5 transition-transform duration-200"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};;