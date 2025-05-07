"use client";

import Modules from "@/components/modules/Modules";
import {useRef} from "react";
import { useRouter, usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { supabase } from "@/lib/supabaseClient";
import { useAuth } from "@/context/AuthContext";
import { getModulePageMap } from "@/lib/db/prod";
import FullPageLoading from "@/components/shared/FullPageLoading";
import { useNavContext } from "@/context/NavContext";

const ModulesPage = () => {
  const [activeSearch, setActiveSearch] = useState(false);
  const [modules, setModules] = useState(null);
  const [fieldPopulated, setFieldPopulated] = useState(false);
  const [filteredModules, setFilteredModules] = useState(modules);
  const [searchQuery, setSearchQuery] = useState("");
  const { user, authInitialized } = useAuth();
  const router = useRouter();

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;

      timer = setTimeout(() => {
        if (modules === null) {
          // hard refresh after 2s of no data
          window.location.reload();
        }
      }, 2000);

    return () => {
      clearTimeout(timer);
    };
  }, []);


  useEffect(() => {
    if (!user) return;
    const loadData = async () => {
      try {
        console.log("loading...");
        const fetchedModules = await getModulePageMap(user?.id);
        console.log("fetchedModules:", fetchedModules);
        setFilteredModules(fetchedModules);
        setModules(fetchedModules);
      } catch (error) {
        console.error("Error fetching modules:", error);
      }
    };

    loadData();
  }, [user, authInitialized]);

  console.log("modules in state: ", modules);

  console.log("user: ", user);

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

  console.log("modules: ", modules)
  return (
    <div>
      {!modules && (
        <FullPageLoading text="We are getting all modules..." />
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
