import { useQuery } from "@tanstack/react-query";
import { getBookingHistory } from "@/src/api/services/eventSpaceService";

export const useBookingHistory = () => {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  return useQuery<any>({
    queryKey: ["booking-history"],
    queryFn: async () => {
      const response = await getBookingHistory();
      return response;
    },
    staleTime: 0,
    refetchOnWindowFocus: false
  });
};
