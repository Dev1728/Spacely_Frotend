import { formatCurrency } from "@/src/utils/formatCurrency";
import { useRouter } from "next/navigation";
import React from "react";
import { FaStar, FaUsers } from "react-icons/fa";
import Like from "../common/Like";
import { handleAuthenticatedAction } from "@/src/utils/authUtils";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export default function SearchItem({ result }: any) {
  const router = useRouter();

  const handleViewDetails = () => {
    handleAuthenticatedAction(
      () => router.push(`/venue-detail/${result._id}`),
      "Please login to view venue details"
    );
  };

  const handleBookNow = () => {
    handleAuthenticatedAction(
      () => router.push(`/booking/${result._id}`),
      "Please login to book this venue"
    );
  };

  return (
    <div className="group pb-6 flex flex-col md:flex-row gap-4 md:gap-6 border-b border-gray-200 hover:bg-gray-50/50 p-4 rounded-lg transition-all duration-300">
      <div className="relative w-full md:w-[300px] h-[200px] md:h-[200px] overflow-hidden rounded-lg">
        <img
          src={result?.venueBannerImage}
          alt={result?.venueName}
          className="w-full h-full object-cover rounded-lg transition-transform duration-300 group-hover:scale-105"
        />
        {result?.rating > 0 && (
          <div className="absolute top-2 left-2 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-full flex items-center gap-1">
            <FaStar className="text-yellow-400" />
            <span className="text-sm font-medium">{result?.rating}</span>
          </div>
        )}
      </div>

      <div className="flex-1 flex flex-col justify-between">
        <div>
          <h4 className="text-lg sm:text-xl font-inter-semibold text-gray-900 group-hover:text-[#E18E47] transition-colors">
            {result?.venueName}
          </h4>
          <p className="text-sm sm:text-base text-gray-600 mt-1">
            {result?.venueAddress}
          </p>

          <div className="flex flex-wrap items-center gap-2 mt-3 mb-2">
            <div className="flex items-center gap-1 text-sm text-gray-600 bg-gray-100 px-3 py-1 rounded-full">
              <FaUsers className="text-[#E18E47]" />
              <span>{result?.venueMaxCapacity} People</span>
            </div>
            {result?.rating > 0 && (
              <div className="flex items-center gap-1 text-sm text-gray-600 bg-gray-100 px-3 py-1 rounded-full">
                <FaStar className="text-yellow-400" />
                <span>{result?.rating} Rating</span>
              </div>
            )}
          </div>

          <div className="flex items-center gap-2 mt-4">
            <div className="flex flex-col">
              <span className="text-lg text-[#27AE60] font-semibold">
                {formatCurrency(result?.pricePerDay)}
              </span>
              <span className="text-xs text-gray-500">per day</span>
            </div>
            {result?.pricePerHour > 0 && (
              <>
                <div className="h-8 w-px bg-gray-200 mx-2" />
                <div className="flex flex-col">
                  <span className="text-base text-gray-700 font-medium">
                    {formatCurrency(result?.pricePerHour)}
                  </span>
                  <span className="text-xs text-gray-500">per hour</span>
                </div>
              </>
            )}
          </div>
        </div>

        <div className="flex flex-col md:hidden gap-3 mt-4">
          <div className="flex justify-between items-center">
            <button className="text-gray-400 hover:text-red-500 transition-colors p-2 hover:bg-red-50 rounded-full">
              <Like like={result?.addToWishList} id={result._id} />
            </button>
            <div className="flex gap-2">
              <button
                className="bg-white border border-[#E18E47] text-[#E18E47] py-2 px-4 rounded-lg text-sm hover:bg-[#E18E47] hover:text-white transition-all duration-300 font-medium"
                onClick={handleViewDetails}
              >
                View Details
              </button>
              <button
                className="bg-[#E18E47] text-white py-2 px-4 rounded-lg text-sm hover:bg-[#D37D36] transition-all duration-300 font-medium shadow-sm hover:shadow"
                onClick={handleBookNow}
              >
                Book Now
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="hidden md:flex flex-col justify-between items-end gap-2">
        <button className="text-gray-400 hover:text-red-500 transition-colors p-2 hover:bg-red-50 rounded-full">
          <Like like={result?.addToWishList} id={result._id} />
        </button>
        <div className="flex gap-2">
          <button
            className="bg-white border border-[#E18E47] text-[#E18E47] py-2 px-4 rounded-lg text-sm hover:bg-[#E18E47] hover:text-white transition-all duration-300 font-medium"
            onClick={handleViewDetails}
          >
            View Details
          </button>
          <button
            className="bg-[#E18E47] text-white py-2 px-4 rounded-lg text-sm hover:bg-[#D37D36] transition-all duration-300 font-medium shadow-sm hover:shadow"
            onClick={handleBookNow}
          >
            Book Now
          </button>
        </div>
      </div>
    </div>
  );
}
