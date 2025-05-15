"use client";

import { useState, useMemo, useCallback, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { getModulePageMap } from "@/lib/db/prod";

import Modules from "@/components/modules/Modules";
import FullPageLoading from "@/components/shared/FullPageLoading";
import Button from "@/components/shared/Button";

const PAGE_SIZE = 5;

export default function ModulesPage() {
  const { user, authInitialized, session } = useAuth();
  const router = useRouter();

  // UI state
  const [searchQuery, setSearchQuery] = useState("");
  const [activeSearch, setActiveSearch] = useState(false);
  const [fieldPopulated, setFieldPopulated] = useState(false);

  // Pagination & data state
  const [pages, setPages] = useState<{ modules: any[]; total: number }[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [isLoading, setIsLoading] = useState(true);
  const [isError, setIsError] = useState(false);
  const [isFetchingNext, setIsFetchingNext] = useState(false);
  const [retryCount, setRetryCount] = useState(0);

  const totalCount = pages.length ? pages[0].total : 0;
  const modules = useMemo(
    () => pages.flatMap((p) => p.modules),
    [pages]
  );
  const hasNextPage = modules.length < totalCount;

  // Core fetch with retry logic
  const fetchPageData = useCallback(
    async (pageNum: number) => {
      try {
        const { modules, total } = await getModulePageMap(
          user!.id,
          pageNum,
          PAGE_SIZE
        );
        return { modules, total };
      } catch (err) {
        console.error("Error fetching page data:", err);
        throw err;
      }
    },
    [user]
  );

  // Load a page (reset or append)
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
        setRetryCount(0); // Reset retry count on successful fetch
      } catch (err) {
        console.error("Error loading page", pageNum, err);
        setIsError(true);
        
        // Implement retry logic
        if (retryCount < 3) {
          setRetryCount(prev => prev + 1);
          setTimeout(() => {
            loadPage(pageNum, append);
          }, 1000 * Math.pow(2, retryCount)); // Exponential backoff
        }
      } finally {
        setIsLoading(false);
        setIsFetchingNext(false);
      }
    },
    [fetchPageData, retryCount]
  );

  // Initial load
  useEffect(() => {
    if (!authInitialized || !user?.id) return;

    setCurrentPage(1);
    loadPage(1, false);
  }, [authInitialized, user, loadPage, session?.access_token]);

  // Load next page
  const fetchNextPage = useCallback(() => {
    if (!hasNextPage || isFetchingNext) return;
    const next = currentPage + 1;
    setCurrentPage(next);
    loadPage(next, true);
  }, [currentPage, hasNextPage, isFetchingNext, loadPage]);

  // Search filtering
  const filteredModules = useMemo(() => {
    if (!searchQuery.trim()) return modules;
    const q = searchQuery.toLowerCase();
    return modules.filter((m) =>
      m.module.toLowerCase().includes(q)
    );
  }, [modules, searchQuery]);

  // UI handlers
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

  // Handle visibility change
  useEffect(() => {
    const handleVisibilityChange = () => {
      if (document.visibilityState === "visible" && !isLoading && !isFetchingNext) {
        // Refresh current page when tab becomes visible
        loadPage(currentPage, false);
      }
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);
    return () => {
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, [currentPage, isLoading, isFetchingNext, loadPage]);

  // Loading / Error states
  if (isLoading && !pages.length) return <FullPageLoading text="Loading modules…" />;

  if (isError && !pages.length) {
    return (
      <div className="p-4 text-red-600">
        Error loading modules.
        <button 
          onClick={() => loadPage(currentPage, false)}
          className="ml-4 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
        >
          Retry
        </button>
      </div>
    );
  }

  // Load more button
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
