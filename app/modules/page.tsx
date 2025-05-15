"use client";

import { useState, useMemo, useCallback, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { getModulePageMap } from "@/lib/db/prod";

import Modules from "@/components/modules/Modules";
import FullPageLoading from "@/components/shared/FullPageLoading";
import Button from "@/components/shared/Button";

const PAGE_SIZE = 5;

export default function ModulesPage() {
  const { user, authInitialized } = useAuth();
  const router = useRouter();

  // — UI state
  const [searchQuery, setSearchQuery]       = useState("");
  const [activeSearch, setActiveSearch]     = useState(false);
  const [fieldPopulated, setFieldPopulated] = useState(false);

  // — Pagination & data
  const [pages, setPages]           = useState<{ modules: any[]; total: number }[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [isLoading, setIsLoading]   = useState(true);
  const [isError, setIsError]       = useState(false);
  const [isFetchingNext, setIsFetchingNext] = useState(false);

  // track whether we're mounted so events don't fire too early
  const mounted = useRef(false);

  const totalCount = pages.length ? pages[0].total : 0;
  
  const modules = useMemo(
    () => pages.flatMap((p) => p.modules),
    [pages]
  );
  const hasNextPage = modules.length < totalCount;

  // core page-fetcher
  const fetchPageData = useCallback(
    async (pageNum: number) => {
      const { modules, total } = await getModulePageMap(
        user!.id,
        pageNum,
        PAGE_SIZE
      );
      return { modules, total };
    },
    [user]
  );

  // load a page (append or reset)
  const loadPage = useCallback(
    async (pageNum: number, append: boolean) => {
      if (append) setIsFetchingNext(true);
      else {
        setIsLoading(true);
        setPages([]);
      }
      setIsError(false);

      try {
        const pageData = await fetchPageData(pageNum);
        setPages((prev) =>
          append ? [...prev, pageData] : [pageData]
        );
      } catch (err) {
        console.error("Error loading page", pageNum, err);
        setIsError(true);
      } finally {
        setIsLoading(false);
        setIsFetchingNext(false);
      }
    },
    [fetchPageData]
  );

  // initial load when auth is ready
  useEffect(() => {
    if (!authInitialized || !user?.id) return;
    mounted.current = true;
    setCurrentPage(1);
    loadPage(1, false);
  }, [authInitialized, user, loadPage]);

  // load next page
  const fetchNextPage = useCallback(() => {
    if (!hasNextPage || isFetchingNext) return;
    const next = currentPage + 1;
    setCurrentPage(next);
    loadPage(next, true);
  }, [currentPage, hasNextPage, isFetchingNext, loadPage]);

  // resume logic: re-fetch ALL loaded pages
  useEffect(() => {
    if (!mounted.current) return;

    const onResume = async () => {
      console.log("⏰ Resume event fired:", {
        focus: document.visibilityState,
        online: navigator.onLine,
      });

      // re-fetch every page you’ve loaded so far
      const pageNums = Array.from({ length: currentPage }, (_, i) => i + 1);
      setIsLoading(true);
      setIsError(false);

      try {
        const freshPages = await Promise.all(
          pageNums.map((n) => fetchPageData(n))
        );
        setPages(freshPages);
      } catch (err) {
        console.error("Error reloading pages on resume", err);
        setIsError(true);
      } finally {
        setIsLoading(false);
      }
    };

    document.addEventListener("visibilitychange", () => {
      if (document.visibilityState === "visible") onResume();
    });
    window.addEventListener("focus", onResume);
    window.addEventListener("online", onResume);

    return () => {
      document.removeEventListener("visibilitychange", () => {
        if (document.visibilityState === "visible") onResume();
      });
      window.removeEventListener("focus", onResume);
      window.removeEventListener("online", onResume);
    };
  }, [currentPage, fetchPageData]);

  // search filtering
  const filteredModules = useMemo(() => {
    if (!searchQuery.trim()) return modules;
    const q = searchQuery.toLowerCase();
    return modules.filter((m) =>
      m.module.toLowerCase().includes(q)
    );
  }, [modules, searchQuery]);

  // UI handlers
  const startSearch = useCallback(() => setActiveSearch(true), []);
  const handleSearch = useCallback((e) => {
    setSearchQuery(e.target.value);
    setFieldPopulated(e.target.value.length > 0);
    setActiveSearch(true);
  }, []);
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

  // loading / error states
  if (isLoading) return <FullPageLoading text="Loading modules…" />;
  if (isError)
    return (
      <div className="p-4 text-red-600">
        Error loading modules.
      </div>
    );

  // “Load more” button
  const nextButton = hasNextPage && (
    <div className="text-center my-4">
      <Button
        colorScheme="yellow"
        onClick={fetchNextPage}
        extraStyles="min-w-[200px]"
        disabled={isFetchingNext}
      >
        {isFetchingNext ? "Loading…" : "Load more"}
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
      />
    </div>
  );
}
