"use client";
import ModuleStations from "@/components/modules/ModuleStations";
import { useParams, useRouter } from "next/navigation";
import { useState } from "react";

const page = () => {
  const params = useParams();
  const module = params.module;

  const stations = [
    {
      station: "Pericard",
      grade: "Not started",
    },
    {
      station: "ACS",
      grade: "Needs work",
    },
    {
      station: "Tietze",
      grade: "Average",
    },
    {
      station: "Arrythmia",
      grade: "Not started",
    },
    {
      station: "Shingles",
      grade: "Excellent",
    },
    {
      station: "Pericard",
      grade: "Not started",
    },
    {
      station: "ACS",
      grade: "Needs work",
    },
    {
      station: "Tietze",
      grade: "Average",
    },
    {
      station: "Arrythmia",
      grade: "Not started",
    },
    {
      station: "Shingles",
      grade: "Excellent",
    },
  ];
  const [activeSearch, setActiveSearch] = useState(false);
  const [fieldPopulated, setFieldPopulated] = useState(false);
  const [filteredStations, setFilteredStations] = useState(stations);
  const [searchQuery, setSearchQuery] = useState("");
  const router = useRouter();
  const startSearch = () => {
    setActiveSearch(true);
  };

  const handleSearch = (e) => {
    const query = e.target.value.toLowerCase();
    setSearchQuery(query);
    setFieldPopulated(query.length > 0);

    // Filter stations based on query
    const filtered = stations.filter((station) =>
      station.station.toLowerCase().includes(query)
    );

    setFilteredStations(filtered);
  };

  const cancelSearch = () => {
    setFieldPopulated(false);
    setActiveSearch(false);
    setSearchQuery("");
    setFilteredStations(stations); // Reset to original stations list
  };

  const handleNavigateBack = () => {
    router.back();
  };
  return (
    <div>
      <ModuleStations
        stations={filteredStations}
        module={module}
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
    </div>
  );
};

export default page;
