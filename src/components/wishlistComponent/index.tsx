import React from "react";
import WishlistItem from "../common/WishlistItem";
import { useWishlist, WishlistVenue } from "@/src/hooks/useWishlist";

export default function WishlistComponent() {
  const { data: wishlistVenues, isLoading, error } = useWishlist();

  if (isLoading) {
    return (
      <div className="bg-white rounded-lg py-[15px] sm:py-[30px] px-[15px] sm:px-[40px] shadow-sm">
        <div className="flex flex-col gap-[20px]">
          {Array.from({ length: 3 }).map((_, index) => (
            <div key={index} className="animate-pulse">
              <div className="h-[200px] bg-gray-200 rounded-lg w-full"></div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-white rounded-lg py-[15px] sm:py-[30px] px-[15px] sm:px-[40px] shadow-sm">
        <div className="text-center text-red-500">
          Error loading wishlist. Please try again later.
        </div>
      </div>
    );
  }

  if (!wishlistVenues || wishlistVenues.length === 0) {
    return (
      <div className="bg-white rounded-lg py-[15px] sm:py-[30px] px-[15px] sm:px-[40px] shadow-sm">
        <div className="text-center text-gray-500">
          Your wishlist is empty. Add some venues to get started!
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg py-[15px] sm:py-[30px] px-[15px] sm:px-[40px] shadow-sm">
      <div className="flex flex-col gap-[20px] h-[calc(100vh-280px)] overflow-y-auto">
        {wishlistVenues.map((venue: WishlistVenue) => (
          <WishlistItem
            key={venue._id}
            type="wishlist"
            venue={{
              addToWishList: venue.addToWishList,
              id: venue._id,
              name: venue.venueName,
              address: venue.venueAddress,
              image: venue.venueBannerImage || venue.venuePhotos[0],
              pricePerDay: venue.pricePerDay,
              pricePerHour: venue.pricePerHour,
              pricePerPlate: venue.pricePerPlate,
              rating: venue.rating,
              capacity: `${venue.venueMinCapacity}-${venue.venueMaxCapacity}`,
              activityType: venue.activityType,
              availability: venue.availability
            }}
          />
        ))}
      </div>
    </div>
  );
}
