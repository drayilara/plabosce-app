"use client";
import Modules from "@/components/modules/Modules";
import { useRouter } from "next/navigation";
import { useState } from "react";

const ModulesPage = () => {
  const modules = [
    { module: "Surgery", stats: 15, status: "in-Progress" },
    { module: "Neuro", stats: 4, status: "complete" },
    { module: "Rheuma", stats: 7, status: "not started" },
    { module: "Cardiology", stats: 8, status: "in-Progress" },
    { module: "Orthopaedics", stats: 9, status: "in-Progress" },
    { module: "Endocrinology", stats: 4, status: "not started" },
    { module: "Surgery", stats: 15, status: "in-Progress" },
    { module: "Neuro", stats: 4, status: "complete" },
    { module: "Rheuma", stats: 7, status: "not started" },
    { module: "Cardiology", stats: 8, status: "in-Progress" },
    { module: "Orthopaedics", stats: 9, status: "in-Progress" },
    { module: "Endocrinology", stats: 4, status: "not started" },
  ];
  const [activeSearch, setActiveSearch] = useState(false);
  const [fieldPopulated, setFieldPopulated] = useState(false);
  const [filteredModules, setFilteredModules] = useState(modules);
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
    const filtered = modules.filter((module) =>
      module.module.toLowerCase().includes(query)
    );

    setFilteredModules(filtered);
  };

  const cancelSearch = () => {
    setFieldPopulated(false);
    setActiveSearch(false);
    setSearchQuery("");
    setFilteredModules(modules); // Reset to original
  };

  const handleOnClick = (route) => {
    router.push(`/modules/${route}`);
  };

  const handleNavigateBack = () => {
    router.back();
  };
  return (
    <div>
      <Modules
        modules={filteredModules}
        activeSearch={activeSearch}
        setActiveSearch={setActiveSearch}
        fieldPopulated={fieldPopulated}
        setFieldPopulated={setFieldPopulated}
        startSearch={startSearch}
        handleSearch={handleSearch}
        cancelSearch={cancelSearch}
        searchQuery={searchQuery}
        onClick={handleOnClick}
        handleNavigateBack={handleNavigateBack}
      />
    </div>
  );
};

export default ModulesPage;
