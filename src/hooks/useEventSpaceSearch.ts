import { InfiniteData, useInfiniteQuery } from "@tanstack/react-query";
import { SearchFilters, ApiResponse } from "@/src/types/eventSpace";
import { searchEventSpaces } from "@/src/api/services/eventSpaceService";

type SearchFiltersWithoutPage = Omit<SearchFilters, "page">;

export const useEventSpaceSearch = (filters: SearchFiltersWithoutPage) => {
  // Remove rating parameters if both are 0
  const processedFilters = { ...filters };
  if (processedFilters.ratingStart === 0 && processedFilters.ratingEnd === 0) {
    delete processedFilters.ratingStart;
    delete processedFilters.ratingEnd;
  }

  return useInfiniteQuery<ApiResponse, Error, InfiniteData<ApiResponse>>({
    queryKey: ["eventSpaces", processedFilters],
    queryFn: ({ pageParam }) =>
      searchEventSpaces({ ...processedFilters, page: pageParam as number }),
    getNextPageParam: (lastPage: ApiResponse) => {
      if (lastPage.data.currentPage < lastPage.data.totalPages) {
        return lastPage.data.currentPage + 1;
      }
      return undefined;
    },
    initialPageParam: 1,
    staleTime: 0,
    refetchOnWindowFocus: false
  });
};
