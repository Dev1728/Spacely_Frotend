"use client";

import React, { useState, useEffect, Suspense } from "react";
import FilterSidebar from "@/src/components/FilterSidebar/page";
import { useEventSpaceSearch } from "@/src/hooks/useEventSpaceSearch";
import { EventSpace } from "@/src/types/eventSpace";
import SearchItem from "@/src/components/search-item";
import { useRouter, useSearchParams } from "next/navigation";

const ITEMS_PER_PAGE = 10;

interface SearchFilters {
  page: number;
  searchQuery: string;
  sortBy: string;
  order: "asc" | "desc";
  limit: number;
  eventType: string;
  location: string;
  date: string;
  startTime: string;
  endTime: string;
  activityType: string;
  ratingStart?: number;
  ratingEnd?: number;
}

type SearchFiltersWithoutPage = Omit<SearchFilters, "page">;

const SearchResultContent = () => {
  const params = new URLSearchParams(); // <-- create empty params to clear all
  const router = useRouter();
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);

  const searchParams = useSearchParams();
  const [filters, setFilters] = useState<SearchFiltersWithoutPage>({
    searchQuery: "",
    sortBy: "pricePerDay",
    order: "asc",
    limit: ITEMS_PER_PAGE,
    eventType: searchParams.get("eventType") || "",
    location: searchParams.get("location") || "",
    date: searchParams.get("date")
      ? new Date(`${searchParams.get("date")}`)?.toISOString().split("T")[0]
      : "",
    startTime: searchParams.get("startTime") || "",
    endTime: searchParams.get("endTime") || "",
    activityType: searchParams.get("activityType") || "",
    ratingStart: parseFloat(searchParams.get("ratingStart") || "0"),
    ratingEnd: parseFloat(searchParams.get("ratingEnd") || "5")
  });

  // Update filters when URL parameters change
  useEffect(() => {
    setFilters((prev) => ({
      ...prev,
      eventType: searchParams.get("eventType") || prev.eventType,
      location: searchParams.get("location") || prev.location,
      date: searchParams.get("date")
        ? new Date(`${searchParams.get("date")}`)?.toISOString().split("T")[0]
        : prev.date,
      startTime: searchParams.get("startTime") || prev.startTime,
      endTime: searchParams.get("endTime") || prev.endTime,
      activityType: searchParams.get("activityType") || prev.activityType,
      ratingStart: parseFloat(
        searchParams.get("ratingStart") || String(prev.ratingStart)
      ),
      ratingEnd: parseFloat(
        searchParams.get("ratingEnd") || String(prev.ratingEnd)
      )
    }));
  }, [searchParams]);

  // Clean filters before sending to API
  const getCleanFilters = (currentFilters: SearchFiltersWithoutPage) => {
    const cleanFilters: Partial<SearchFiltersWithoutPage> = {
      ...currentFilters
    };

    // Remove rating filters if they're 0 or default values
    if (cleanFilters.ratingStart === 0) {
      delete cleanFilters.ratingStart;
    }
    if (cleanFilters.ratingEnd === 0 || cleanFilters.ratingEnd === 5) {
      delete cleanFilters.ratingEnd;
    }

    // Remove empty string values
    Object.keys(cleanFilters).forEach((key) => {
      const typedKey = key as keyof SearchFiltersWithoutPage;
      if (cleanFilters[typedKey] === "") {
        delete cleanFilters[typedKey];
      }
    });

    // Ensure date is properly formatted for the API
    if (cleanFilters.date) {
      try {
        const dateObj = new Date(cleanFilters.date);
        if (!isNaN(dateObj.getTime())) {
          cleanFilters.date = dateObj.toISOString().split("T")[0];
        } else {
          cleanFilters.date = undefined;
        }
      } catch {
        cleanFilters.date = undefined;
      }
    }

    return cleanFilters;
  };

  const { data, isLoading, isFetchingNextPage, hasNextPage, fetchNextPage } =
    useEventSpaceSearch(getCleanFilters(filters));

  const totalResults = data?.pages[0]?.data.totalEventSpaces || 0;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const allEvents = data?.pages.flatMap((page: any) => page.data.events) || [];

  const handleSortChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const [sortBy, order] = e.target.value.split("-") as [
      string,
      "asc" | "desc"
    ];
    setFilters((prev) => ({
      ...prev,
      sortBy,
      order
    }));
  };

  const handleSearch = (query: string) => {
    setFilters((prev) => ({
      ...prev,
      searchQuery: query
    }));
  };

  const handleFilterChange = (newFilters: Partial<SearchFilters>) => {
    setFilters((prev) => {
      const updatedFilters = {
        ...prev,
        ...newFilters
      };

      // If onlyDate is provided in newFilters, update the date field
      if ("onlyDate" in newFilters && typeof newFilters.onlyDate === "string") {
        updatedFilters.date = newFilters.onlyDate;
      }

      return updatedFilters;
    });
  };

  const handleClearFilters = () => {
    router.push(`?${params.toString()}`);
    setFilters({
      searchQuery: "",
      sortBy: "pricePerDay",
      order: "asc",
      limit: ITEMS_PER_PAGE,
      eventType: "",
      location: "",
      date: "",
      startTime: "",
      endTime: "",
      activityType: "",
      ratingStart: 0,
      ratingEnd: 5
    });
  };

  return (
    <div className="min-h-screen bg-black text-gray-800">
      <div className="bg-white min-h-screen">
        <div className="flex flex-col md:flex-row px-4 sm:px-6 md:px-[67px] py-6 sm:py-10 md:gap-[40px]">
          {/* Mobile Filter Button */}
          <button
            onClick={() => setIsMobileFilterOpen(!isMobileFilterOpen)}
            className="md:hidden w-[fit-content] flex items-center gap-2 px-4 py-2 rounded-lg mb-2 shadow-[0_2px_8px_rgba(0,0,0,0.15)] hover:shadow-[0_4px_12px_rgba(0,0,0,0.2)] transition-shadow"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              viewBox="0 0 20 20"
              fill="currentColor"
            >
              <path
                fillRule="evenodd"
                d="M3 3a1 1 0 011-1h12a1 1 0 011 1v3a1 1 0 01-.293.707L12 11.414V15a1 1 0 01-.293.707l-2 2A1 1 0 018 17v-5.586L3.293 6.707A1 1 0 013 6V3z"
                clipRule="evenodd"
              />
            </svg>
            Filters
          </button>

          {/* Mobile Filter Sidebar */}
          <div
            className={`fixed inset-0 z-50 md:hidden ${
              isMobileFilterOpen ? "block" : "hidden"
            }`}
          >
            <div
              className="absolute inset-0 bg-[#0000003a] bg-opacity-50"
              onClick={() => setIsMobileFilterOpen(false)}
            ></div>
            <div className="absolute right-0 top-0 h-full w-[86%] bg-white overflow-y-auto p-4">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-semibold">Filters</h2>
                <button
                  onClick={() => setIsMobileFilterOpen(false)}
                  className="text-gray-500"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-6 w-6"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                </button>
              </div>
              <FilterSidebar
                onFilterChange={handleFilterChange}
                initialFilters={{
                  searchQuery: filters.searchQuery,
                  sortBy: filters.sortBy,
                  order: filters.order,
                  limit: filters.limit,
                  eventType: filters.eventType,
                  location: filters.location,
                  activityType: filters.activityType,
                  onlyDate: filters.date,
                  startTime: filters.startTime,
                  endTime: filters.endTime,
                  ratingStart: filters.ratingStart,
                  ratingEnd: filters.ratingEnd
                }}
              />
            </div>
          </div>

          {/* Desktop Filter Sidebar */}
          <div className="hidden md:block">
            <FilterSidebar
              onFilterChange={handleFilterChange}
              initialFilters={{
                searchQuery: filters.searchQuery,
                sortBy: filters.sortBy,
                order: filters.order,
                limit: filters.limit,
                eventType: filters.eventType,
                location: filters.location,
                activityType: filters.activityType,
                onlyDate: filters.date,
                startTime: filters.startTime,
                endTime: filters.endTime,
                ratingStart: filters.ratingStart,
                ratingEnd: filters.ratingEnd
              }}
            />
          </div>
          <div className="flex-1 bg-white shadow-lg rounded-lg p-4 sm:p-6 overflow-auto">
            <div className="mb-6">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-4">
                <div className="w-full sm:w-1/2 space-y-2">
                  <input
                    type="text"
                    placeholder="Search venues..."
                    value={filters.searchQuery}
                    onChange={(e) => handleSearch(e.target.value)}
                    className="w-full p-2 border border-gray-300 rounded-lg"
                  />
                  {(filters.eventType ||
                    filters.location ||
                    filters.date ||
                    filters.activityType) && (
                    <div className="flex flex-wrap gap-2">
                      {filters.eventType && (
                        <span className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-[#E18E47]/10 text-[#E18E47]">
                          {filters.eventType}
                          <button
                            onClick={() =>
                              handleFilterChange({ eventType: "" })
                            }
                            className="ml-2 hover:text-red-500"
                          >
                            ×
                          </button>
                        </span>
                      )}
                      {filters.location && (
                        <span className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-[#E18E47]/10 text-[#E18E47]">
                          {filters.location}
                          <button
                            onClick={() => handleFilterChange({ location: "" })}
                            className="ml-2 hover:text-red-500"
                          >
                            ×
                          </button>
                        </span>
                      )}
                      {filters.activityType && (
                        <span className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-[#E18E47]/10 text-[#E18E47]">
                          {filters.activityType}
                          <button
                            onClick={() =>
                              handleFilterChange({ activityType: "" })
                            }
                            className="ml-2 hover:text-red-500"
                          >
                            ×
                          </button>
                        </span>
                      )}
                      {filters.date && (
                        <span className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-[#E18E47]/10 text-[#E18E47]">
                          {new Date(filters.date).toLocaleDateString()}
                          <button
                            onClick={() => handleFilterChange({ date: "" })}
                            className="ml-2 hover:text-red-500"
                          >
                            ×
                          </button>
                        </span>
                      )}
                      <button
                        onClick={handleClearFilters}
                        className="text-sm text-gray-500 hover:text-[#E18E47]"
                      >
                        Clear all
                      </button>
                    </div>
                  )}
                </div>
                <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 w-full sm:w-auto">
                  <p className="text-xl sm:text-2xl font-inter-semibold">
                    {totalResults} Results Found
                  </p>
                  <select
                    className="p-2 rounded-lg bg-gray-100 text-sm"
                    value={`${filters.sortBy}-${filters.order}`}
                    onChange={handleSortChange}
                  >
                    <option value="pricePerDay-asc">
                      Price: Lowest to High
                    </option>
                    <option value="pricePerDay-desc">Price: High to Low</option>
                    <option value="rating-desc">Rating: High to Low</option>
                    <option value="rating-asc">Rating: Low to High</option>
                  </select>
                </div>
              </div>
            </div>
            <div className="space-y-6">
              {allEvents.length > 0 ? (
                allEvents.map((result: EventSpace) => (
                  <div key={result?._id}>
                    <SearchItem result={result} />
                  </div>
                ))
              ) : (
                <>
                  {isLoading ? (
                    <div className="flex justify-center items-center h-40">
                      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900"></div>
                    </div>
                  ) : (
                    <div className="text-center py-8">
                      <p className="text-gray-500 text-lg">
                        No venues found matching your criteria.
                      </p>
                      <button
                        onClick={handleClearFilters}
                        className="mt-4 text-[#E18E47] hover:underline"
                      >
                        Clear all filters
                      </button>
                    </div>
                  )}
                </>
              )}
            </div>

            {hasNextPage && (
              <div className="flex justify-center my-6">
                <button
                  onClick={() => {
                    if (hasNextPage && !isFetchingNextPage) {
                      fetchNextPage();
                    }
                  }}
                  disabled={isFetchingNextPage}
                  className="bg-[#E18E47] text-white py-2 px-4 rounded-lg hover:bg-[#D37D36] transition-colors disabled:opacity-50"
                >
                  {isFetchingNextPage ? (
                    <div className="animate-spin rounded-full border-2 border-t-2 border-white h-5 w-5"></div>
                  ) : (
                    "Load More"
                  )}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

const SearchResult = () => {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-black text-gray-800">
          <div className="bg-white min-h-screen flex justify-center items-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900"></div>
          </div>
        </div>
      }
    >
      <SearchResultContent />
    </Suspense>
  );
};

export default SearchResult;
