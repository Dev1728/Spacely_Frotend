import axiosClient from "@/src/api/axiosClient";
import {
  SearchFilters,
  ApiResponse,
  VenueDetailsResponse
} from "@/src/types/eventSpace";

export const searchEventSpaces = async (
  filters: SearchFilters
): Promise<ApiResponse> => {
  const queryParams = new URLSearchParams();

  Object.entries(filters).forEach(([key, value]) => {
    if (value !== undefined && value !== "") {
      queryParams.append(key, value.toString());
    }
  });

  const response = await axiosClient.get<ApiResponse>(
    `/api/v3/search/getEventSpace?${queryParams.toString()}`
  );

  return response.data;
};

export const getCategoryWiseListing = async (): Promise<
  VenueDetailsResponse
> => {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const response: any = await axiosClient.get<VenueDetailsResponse>(
    `/api/v3/see-all`
  );
  return response.data.data;
};

export const getVenueDetails = async (
  venueId: string
): Promise<VenueDetailsResponse> => {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const response: any = await axiosClient.get<VenueDetailsResponse>(
    `/api/v3/space/${venueId}`
  );
  return response.data.data;
};

export const getWishlist = async (): Promise<VenueDetailsResponse> => {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const response: any = await axiosClient.get<VenueDetailsResponse>(
    `/api/v3/booking/viewWishList`
  );
  return response.data.data;
};

export const getSimilar = async (id: string): Promise<VenueDetailsResponse> => {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const response: any = await axiosClient.get<VenueDetailsResponse>(
    `/api/v3/recommendation/${id}`
  );
  return response.data.data;
};

export const getBookingHistory = async () => {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const response: any = await axiosClient.get(`/api/v3/booking/history`);
  return response.data.data;
};

export const LikeSpace = async (
  spaceId: string,
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  data: any
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
): Promise<any> => {
  const response = await axiosClient.put(
    `/api/v3/booking/addToWishList/${spaceId}`,
    data
  );
  return response.data;
};

export const unLikeSpace = async (
  spaceId: string
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
): Promise<any> => {
  const response = await axiosClient.put(`/api/v3/booking/delete/${spaceId}`);
  return response.data;
};
