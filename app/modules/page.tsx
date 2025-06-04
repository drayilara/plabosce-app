"use client";

import { useState, useMemo, useCallback, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { getModulePageMap } from "@/lib/db/prod";

import { useInfiniteQuery } from "@tanstack/react-query";
import Modules from "@/components/modules/Modules";
import FullPageLoading from "@/components/shared/FullPageLoading";
import Button from "@/components/shared/Button";
import { toast } from "react-hot-toast";
import allStations from "@/lib/all-station-ids";

const PAGE_SIZE = 5;

export default function ModulesPage() {
  const { user, authInitialized } = useAuth();
  const router = useRouter();

  const [searchQuery, setSearchQuery]       = useState("");
  const [activeSearch, setActiveSearch]     = useState(false);
  const [fieldPopulated, setFieldPopulated] = useState(false);

  const {
    data,
    isLoading,
    isError,
    fetchNextPage,
    isFetchingNextPage,
    hasNextPage,
  } = useInfiniteQuery({
    queryKey: ["modules", user?.id],
    queryFn: async ({ pageParam = 1 }) => {
      const res = await getModulePageMap(user.id, pageParam, PAGE_SIZE);
      return { ...res, page: pageParam };
    },
    getNextPageParam: (lastPage, pages) => {
      return pages.length * PAGE_SIZE < lastPage.total
        ? pages.length + 1
        : undefined;
    },
    enabled: authInitialized && !!user?.id,
    staleTime: 1000 * 60 * 5,   
    initialPageParam: 1,
  });

  const handleRandomStation = () => {
    const randomStation = allStations[Math.floor(Math.random() * allStations.length)]
    router.push(`/modules/${randomStation.module_id}/${randomStation.station_id}?mode=random-station&station=${randomStation.station_id}`);
  }


  console.log("Error fetching modules: ", isError);
  console.log("isLoading", isLoading);
  console.log("data", data);

  const modules = useMemo(
    () => data?.pages.flatMap((p) => p.modules) || [],
    [data]
  );

  const filteredModules = useMemo(() => {
    if (!searchQuery.trim()) return modules;
    const q = searchQuery.toLowerCase();
    return modules.filter((m) =>
      m.module.toLowerCase().includes(q)
    );
  }, [modules, searchQuery]);

  const startSearch = useCallback(() => setActiveSearch(true), []);
  const handleSearch = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const q = e.target.value;
      setSearchQuery(q);
      setFieldPopulated(q.length > 0);
      setActiveSearch(true);
    },
    []
  );
  const cancelSearch = useCallback(() => {
    setSearchQuery("");
    setFieldPopulated(false);
    setActiveSearch(false);
  }, []);

  const handleOnClick = useCallback(
    (route: string) => router.push(`/modules/${route}`),
    [router]
  );
  const handleNavigateBack = useCallback(
    () => router.push("/dashboard"),
    [router]
  );

  useEffect(() => {
    if (isError) toast.error("Unable to load modules");
  }, [isError]);


  if (isLoading) {
    return <FullPageLoading text="Loading modules…" />;
  }


  const nextButton = hasNextPage && (
    <div className="text-center my-4">
      <Button
        colorScheme="yellow"
        onClick={() => fetchNextPage()}
        extraStyles="min-w-[200px]"
        disabled={isFetchingNextPage}
      >
        {isFetchingNextPage ? "Loading…" : "Load more"}
      </Button>
    </div>
  );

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
        nextButton={nextButton}
        handleRandomStation={handleRandomStation}
      />
    </div>
  );
}
