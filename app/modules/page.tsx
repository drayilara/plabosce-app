"use client";
import Modules from "@/components/modules/Modules";
import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import { supabase } from "@/lib/supabaseClient";
import { useAuth } from "@/context/AuthContext";
import { getModulePageMap } from "@/lib/db/prod";
import FullPageLoading from "@/components/shared/FullPageLoading";
import { useNavContext } from "@/context/NavContext";

const ModulesPage = () => {
  const [activeSearch, setActiveSearch] = useState(false);
  const { modules, setModules } = useNavContext();
  const [fieldPopulated, setFieldPopulated] = useState(false);
  const [filteredModules, setFilteredModules] = useState(modules);
  const [searchQuery, setSearchQuery] = useState("");
  const { user, authInitialized } = useAuth();

  const router = useRouter();

  useEffect(() => {
    const loadData = async () => {
      if (!user) return;
      const fetchedModules = await getModulePageMap(user?.id);
      setFilteredModules(fetchedModules);
      setModules(fetchedModules);
    };
    loadData();
  }, [user, authInitialized]);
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
      {!modules && (
        <FullPageLoading text="We are getting some information..." />
      )}

      {modules && (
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
      )}
    </div>
  );
};

export default ModulesPage;
