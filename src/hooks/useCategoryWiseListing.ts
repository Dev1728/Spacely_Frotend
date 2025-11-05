import { useQuery } from "@tanstack/react-query";
import { getCategoryWiseListing } from "@/src/api/services/eventSpaceService";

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

export interface Category {
  _id: string;
  categoryName: string;
  spaces: WishlistVenue[];
  subCategories: Array<{
    _id: string;
    subCategoryName: string;
    spaces: WishlistVenue[];
  }>;
}

interface CategoryResponse {
  categories: Category[];
  totalCategories: number;
  currentPage: number;
  totalPages: number;
  pageSize: number;
}

export const useCategoryWiseListing = () => {
  return useQuery<CategoryResponse>({
    queryKey: ["category-wise-listing"],
    queryFn: async () => {
      const response = await getCategoryWiseListing();
      return (response as unknown) as CategoryResponse;
    },
    staleTime: 0,
    refetchOnWindowFocus: false
  });
};
