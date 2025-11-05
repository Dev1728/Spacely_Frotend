import React from "react";
import WishlistItem from "../common/WishlistItem";
import { useBookingHistory } from "@/src/hooks/useBookingHistory";

export default function BookingHistory() {
  const { data } = useBookingHistory();
  return (
    <div className="bg-white rounded-lg py-[15px] sm:py-[30px] px-[15px] sm:px-[40px] shadow-sm">
      <div className="h-[calc(100vh-200px)] sm:h-[calc(100vh-280px)] overflow-y-auto">
        <div className="font-inter-semibold text-[16px] sm:text-[18px] mb-[15px] sm:mb-[20px]">
          Present Booking
        </div>
        <div className="flex flex-col gap-[15px] sm:gap-[20px]">
          {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
          {data?.presentBookings?.map((item: any, index: number) => (
            <WishlistItem
              key={index}
              venue={{
                addToWishList: item?.addToWishList,
                id: item?.venue?._id,
                name: item?.venue?.venueName,
                address: item?.venue?.venueAddress,
                image:
                  item?.venue?.venueBannerImage ||
                  item?.venue?.venuePhotos?.[0],
                pricePerDay: item?.venue?.pricePerDay,
                pricePerHour: item?.venue?.pricePerHour,
                pricePerPlate: item?.venue?.pricePerPlate,
                rating: item?.venue?.rating,
                capacity: `${item?.venue?.venueMinCapacity}-${item?.venue?.venueMaxCapacity}`,
                activityType: item?.venue?.activityType,
                availability: item?.venue?.availability
              }}
            />
          ))}
        </div>
        <div className="font-inter-semibold text-[16px] sm:text-[18px] my-[15px] sm:my-[20px]">
          Past Booking
        </div>
        <div className="flex flex-col gap-[15px] sm:gap-[20px]">
          {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
          {data?.pastBookings?.map((item: any, index: number) => (
            <WishlistItem
              key={index}
              venue={{
                addToWishList: item?.venue?.addToWishList,
                id: item?.venue?._id,
                name: item?.venue?.venueName,
                address: item?.venue?.venueAddress,
                image:
                  item?.venue?.venueBannerImage ||
                  item?.venue?.venuePhotos?.[0],
                pricePerDay: item?.venue?.pricePerDay,
                pricePerHour: item?.venue?.pricePerHour,
                pricePerPlate: item?.venue?.pricePerPlate,
                rating: item?.venue?.rating,
                capacity: `${item?.venue?.venueMinCapacity}-${item?.venue?.venueMaxCapacity}`,
                activityType: item?.venue?.activityType,
                availability: item?.venue?.availability
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
