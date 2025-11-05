import { useQuery } from "@tanstack/react-query";
import { getWishlist } from "@/src/api/services/eventSpaceService";

export interface WishlistVenue {
  _id: string;
  venueName: string;
  venueAddress: string;
  pricePerDay: number;
  pricePerHour: number;
  pricePerPlate: number;
  rating: number;
  reviews: string;
  venueBannerImage: string;
  venuePhotos: string[];
  activityType: string;
  venueMinCapacity: number;
  venueMaxCapacity: number;
  availability: string;
  addToWishList: boolean;
}

export const useWishlist = () => {
  return useQuery<WishlistVenue[]>({
    queryKey: ["wish-list"],
    queryFn: async () => {
      const response = await getWishlist();
      return (response as unknown) as WishlistVenue[];
    },
    staleTime: 0,
    refetchOnWindowFocus: false
  });
};
