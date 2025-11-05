import React from "react";
import { Button } from "../Button";
import { useRouter } from "next/navigation";
import { FaStar, FaMapMarkerAlt } from "react-icons/fa";
import WishlistConfirm from "../wishlist-confirm";
import Like from "../Like";

interface VenueProps {
  id: string;
  name: string;
  address: string;
  image: string;
  pricePerDay: number;
  pricePerHour: number;
  pricePerPlate: number;
  rating: number;
  capacity: string;
  activityType: string;
  availability: string;
  addToWishList: boolean;
}

interface WishlistItemProps {
  type?: string;
  venue: VenueProps;
  showPricePerHour?: boolean;
}

export default function WishlistItem({
  type,
  venue,
  showPricePerHour = true
}: WishlistItemProps) {
  const router = useRouter();
  const [isModelOpen, setIsModelOpen] = React.useState(false);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0
    }).format(price);
  };

  return (
    <div className="group flex flex-col sm:flex-row p-[10px] gap-[12px] sm:gap-[16px] border relative border-[#CCCCCC73] rounded-[10px] shadow-sm hover:shadow-md transition-all duration-300 mr-[10px] bg-white hover:border-[#DB8032]/20">
      <div className="relative w-full sm:w-[140px] h-[200px] sm:h-auto overflow-hidden rounded-lg">
        <img
          src={venue?.image}
          alt={venue?.name}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
        {venue?.rating > 0 && (
          <div className="absolute top-2 left-2 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-full flex items-center gap-1">
            <FaStar className="text-yellow-400" />
            <span className="text-sm font-medium">{venue?.rating}</span>
          </div>
        )}
      </div>

      {type === "wishlist" && (
        <>
          <div className="absolute top-[10px] right-[10px] cursor-pointer">
            <Like like={true} id={venue.id} />
          </div>
          {isModelOpen && <WishlistConfirm setIsModelOpen={setIsModelOpen} />}
        </>
      )}

      <div className="w-full flex flex-col justify-between gap-4 sm:gap-0">
        <div>
          <div className="text-[#1D2939] text-[18px] sm:text-[24px] font-inter-semibold group-hover:text-[#DB8032] transition-colors">
            {venue?.name}
          </div>
          <div className="flex items-center gap-2 text-gray-500 mt-1">
            <FaMapMarkerAlt className="text-[#DB8032]" />
            <span className="text-sm">{venue?.address}</span>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-[12px] justify-between items-end mt-4">
          <div>
            <div className="flex gap-[2px] items-baseline">
              <span className="text-[#27AE60] font-inter-semibold text-[20px] sm:text-[24px]">
                {formatPrice(venue?.pricePerDay)}
              </span>
              {showPricePerHour && (
                <span className="text-[#11111185] text-[12px] sm:text-[14px] ml-2">
                  ({formatPrice(venue?.pricePerHour)}/hr)
                </span>
              )}
            </div>
            {showPricePerHour && (
              <div className="text-[#667085] text-xs font-medium mt-1">
                {venue?.pricePerPlate > 0 &&
                  `${formatPrice(venue?.pricePerPlate)} per plate`}
              </div>
            )}
          </div>

          <div className="flex gap-[8px] items-center">
            {type !== "wishlist" ? (
              <Button
                variant="outline"
                className="text-[#DB8032] !border-[#DB8032] rounded-lg text-[12px] sm:text-base px-4 hover:bg-[#DB8032] hover:text-white transition-colors"
                size="md"
                onClick={() => router.push(`/contactus`)}
              >
                Contact us
              </Button>
            ) : (
              <Button
                variant="outline"
                className="text-[#DB8032] !border-[#DB8032] rounded-lg text-[12px] sm:text-base px-4 hover:bg-[#DB8032] hover:text-white transition-colors"
                size="md"
                onClick={() => router.push(`/venue-detail/${venue?.id}`)}
              >
                View details
              </Button>
            )}

            <Button
              variant="primary"
              className="rounded-lg text-[12px] sm:text-base px-4 bg-[#DB8032] hover:bg-[#C67329] transition-colors"
              size="md"
              onClick={() => router.push(`/booking/${venue?.id}`)}
            >
              Book Now
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
