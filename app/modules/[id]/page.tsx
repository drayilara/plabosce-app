"use client";

import ModuleStations from "@/components/modules/ModuleStations";
import { useParams, useRouter } from "next/navigation";
import {useEffect, useRef} from "react";
import { useState } from "react";
import {useAuth} from "@/context/AuthContext";
import { getStationsMap } from "@/lib/db/prod";
import FullPageLoading from "@/components/shared/FullPageLoading";
import allStations from "@/lib/all-station-ids";

const page = () => {
  const params = useParams();
  const moduleId = params.id;
  const {user} = useAuth();
  const [activeSearch, setActiveSearch] = useState(false);
  const [fieldPopulated, setFieldPopulated] = useState(false);
  const [filteredStations, setFilteredStations] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const router = useRouter();
  const [module, setModule] = useState(null);
  const [stations, setStations] = useState([]);

  const [visibleDiagnosisId, setVisibleDiagnosisId] = useState(null);

  const timerRef = useRef(null);

  // This effect handles the 10-second auto-hide logic
  useEffect(() => {
    // Clear any existing timer when the visible diagnosis changes
    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }

    // If a diagnosis is visible, set a new timer
    if (visibleDiagnosisId) {
      timerRef.current = setTimeout(() => {
        setVisibleDiagnosisId(null);
      }, 10000); // 10 seconds
    }

    // Cleanup function to clear the timer if the component unmounts
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, [visibleDiagnosisId]);

  const handleToggleDiagnosis = (stationId) => {
    // If the same diagnosis is clicked again, hide it. Otherwise, show the new one.
    setVisibleDiagnosisId(currentId => (currentId === stationId ? null : stationId));
  };

  console.log("filtered: ", filteredStations)

  useEffect(() => {
    if (!user || !moduleId) {
      return;
    }

    const fetchStations = async () => {
      const all = await getStationsMap(moduleId, user.id);
      setStations(all?.stations);
      setFilteredStations(all?.stations)
      setModule(all?.moduleName);
    }

    fetchStations()
  }, [user, params]);

  console.log("stations: ", stations);
  console.log("module: ", module);

  const startSearch = () => {
    setActiveSearch(true);
  };

  const handleSearch = (e) => {
    const query = e.target.value.toLowerCase();
    setSearchQuery(query);
    setFieldPopulated(query.length > 0);

    // Filter stations based on query
    const filtered = stations.filter((station) =>
      station.name.toLowerCase().includes(query)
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
    router.push("/modules");
  };

  const generateRandomStation = () => {
    const filtered = allStations.filter((item) => String(item.module_id) == moduleId);
    const rando = filtered[Math.floor(Math.random() * filtered.length)];
    console.log("rando: ", rando);
    router.push(`/modules/${moduleId}/${rando.station_id}?mode=random-station&station=${rando.station_id}`);
  }


  return (
    <div>
      {!user || !module && <FullPageLoading text="Getting your stations..."/>}
      {
        user && module && (
            <ModuleStations
            moduleId={moduleId}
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
            generateRandomStation={generateRandomStation}
            visibleDiagnosisId={visibleDiagnosisId}
            handleToggleDiagnosis={handleToggleDiagnosis}
          />
        )
      }
      
    </div>
  );
};

export default page;
