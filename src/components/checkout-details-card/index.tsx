import React from "react";
import { FaClock, FaUsers, FaMapMarkerAlt } from "react-icons/fa";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export default function CheckoutDetailsCard({ venue }: { venue: any }) {
  return (
    <div className="bg-white rounded-lg shadow-sm overflow-hidden">
      <div className="relative w-full h-48">
        <img
          src={venue?.venueBannerImage || "/Pasted image.png"}
          alt={venue?.venueName}
          className="w-full h-full object-cover"
        />
      </div>
      <div className="p-6">
        <div className="flex justify-between items-start mb-4">
          <div>
            <h2 className="text-2xl font-inter-semibold mb-2">
              {venue?.venueName}
            </h2>
            <div className="flex items-center gap-2 text-gray-600 mb-2">
              <FaMapMarkerAlt className="text-[#e39856]" />
              <span className="text-sm">{venue?.venueAddress}</span>
            </div>
          </div>
          <div className="flex items-center gap-1 bg-[#FFF8E6] px-3 py-1 rounded-full">
            <img src="/star.svg" alt="rating" className="w-4 h-4" />
            <span className="text-[#FFB800] font-semibold">
              {venue?.rating}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-4">
          <div className="flex items-center gap-2">
            <FaClock className="text-[#e39856]" />
            <div>
              <p className="text-sm text-gray-600">Timings</p>
              <p className="text-sm font-semibold">
                {venue?.openingTime} - {venue?.closingTime}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <FaUsers className="text-[#e39856]" />
            <div>
              <p className="text-sm text-gray-600">Capacity</p>
              <p className="text-sm font-semibold">
                {venue?.venueMinCapacity} - {venue?.venueMaxCapacity} People
              </p>
            </div>
          </div>
        </div>

        <div className="mb-4">
          <h3 className="text-sm font-semibold mb-2">Amenities</h3>
          <div className="flex flex-wrap gap-2">
            {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
            {venue?.amenities?.slice(0, 5).map((amenity: any, index: any) => (
              <span
                key={index}
                className="text-xs bg-gray-100 text-gray-700 px-3 py-1 rounded-full"
              >
                {amenity}
              </span>
            ))}
            {venue?.amenities?.length > 5 && (
              <span className="text-xs text-[#e39856]">
                +{venue.amenities.length - 5} more
              </span>
            )}
          </div>
        </div>

        <div className="border-t pt-4">
          <div className="flex justify-between items-center">
            <div>
              <p className="text-sm text-gray-600">Price</p>
              <div className="flex items-baseline gap-2">
                <span className="text-xl font-semibold text-[#e39856]">
                  ₹{venue?.pricePerDay.toLocaleString()}
                </span>
                <span className="text-sm text-gray-500">/day</span>
              </div>
            </div>
            <div className="text-right">
              <p className="text-sm text-gray-600">Hourly Rate</p>
              <div className="flex items-baseline gap-2">
                <span className="text-lg font-semibold">
                  ₹{venue?.pricePerHour.toLocaleString()}
                </span>
                <span className="text-sm text-gray-500">/hour</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
