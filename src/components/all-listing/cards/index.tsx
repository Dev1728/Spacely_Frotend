import React from "react";
import { Button } from "../../common/Button";
import { WishlistVenue } from "@/src/hooks/useCategoryWiseListing";
import { useRouter } from "next/navigation";
import { handleAuthenticatedAction } from "@/src/utils/authUtils";
import Like from "../../common/Like";

interface CardsProps {
  venue: WishlistVenue;
  bookingButton?: boolean;
}

export default function Cards({ venue, bookingButton }: CardsProps) {
  const router = useRouter();
  const handleBookNow = () => {
    handleAuthenticatedAction(
      () => router.push(`/venue-detail/${venue._id}`),
      "Please login to view this venue details."
    );
  };
  return (
    <div
      className="w-full rounded-[24px] mb-[100px] cursor-pointer"
      style={{
        boxShadow: `
        0px 1.85px 3.15px 0px #00000001,
        0px 8.15px 6.52px 0px #00000002,
        0px 20px 13px 0px #00000003,
        0px 38.52px 25.48px 0px #00000003,
        0px 64.81px 46.85px 0px #00000004,
        0px 100px 80px 0px #00000005
      `
      }}
      onClick={handleBookNow}
    >
      <div className="object-fit overflow-hidden rounded-t-[24px] h-[200px]">
        <img
          src={venue.venueBannerImage || "/image.jpg"}
          alt={venue.venueName}
          className="w-full h-full object-cover"
        />
      </div>
      <div className="p-[20px]">
        <div className="flex justify-between">
          <div className="mb-[12px]">
            <div className="text-[#5E6282] text-[18px] font-inter-medium w-[190px] overflow-hidden text-ellipsis whitespace-nowrap">
              {venue.venueName}
            </div>
            <div className="text-[#5E6282] flex items-center gap-1">
              {venue.rating} <img src="/star.svg" alt="" />
            </div>
          </div>
          <div className="flex flex-col items-end">
            <div className="text-[15px] text-[#219653] font-inter-semibold">
              ₹{venue.pricePerDay.toLocaleString("en-IN")}/-
            </div>
            <span className="text-[12px] text-[#5E6282] font-inter-medium">
              Per day
            </span>
          </div>
        </div>
        <div className="flex gap-2 text-[#5E6282] font-inter-medium items-center">
          <img src="/dir.svg" alt="" width={20} />
          <span className="truncate">{venue.venueAddress}</span>
        </div>
        {bookingButton && (
          <div className="flex gap-2 text-[#5E6282] font-inter-medium mt-[10px]">
            <Button
              className="bg-[#AE4A84] text-white w-full"
              onClick={(e) => {
                e.stopPropagation();
                handleAuthenticatedAction(
                  () => router.push(`/booking/${venue._id}`),
                  "Please login to book this venue"
                );
              }}
            >
              Book now
            </Button>
            <button className="flex items-center justify-center w-[40px]">
              <Like like={venue.addToWishList} id={venue._id} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
