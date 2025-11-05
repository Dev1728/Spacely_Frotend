import { useQuery } from "@tanstack/react-query";
import { VenueDetailsResponse } from "@/src/types/eventSpace";
import { getVenueDetails } from "@/src/api/services/eventSpaceService";

export const useVenueDetails = (venueId: string) => {
  return useQuery<VenueDetailsResponse, Error>({
    queryKey: ["venueDetails", venueId],
    queryFn: () => {
      const res = getVenueDetails(venueId);
      return res;
    },
    staleTime: 0,
    refetchOnWindowFocus: false
  });
};
