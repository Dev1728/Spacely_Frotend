"use client";

import React from "react";
import { VenueDetailsResponse } from "@/src/types/eventSpace";
import { FaStar } from "react-icons/fa";

interface ReviewProps {
  venue: VenueDetailsResponse;
}

const Review = ({ venue }: ReviewProps) => {
  return (
    <div className="space-y-6">
      {/* Rating Overview */}
      <div className="flex items-center gap-6">
        <div className="text-center">
          <div className="text-4xl font-bold text-gray-900 mb-1">
            {venue.rating}
          </div>
          <div className="flex items-center gap-1 text-yellow-400">
            {Array.from({ length: 5 }).map((_, index) => (
              <FaStar
                key={index}
                className={
                  index < Math.floor(venue.rating)
                    ? "text-yellow-400"
                    : "text-gray-300"
                }
              />
            ))}
          </div>
          <div className="text-sm text-gray-500 mt-1">{venue.reviews}</div>
        </div>
      </div>

      {/* Review Message */}
      <div className="bg-gray-50 rounded-lg p-6">
        <p className="text-gray-600 italic">&quot;{venue.reviews}&quot;</p>
      </div>

      {/* Additional Info */}
      <div className="border-t pt-6 mt-6">
        <h3 className="text-lg font-semibold mb-4">Additional Information</h3>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <p className="text-gray-500">Availability</p>
            <p className="font-medium">{venue.availability}</p>
          </div>
          <div>
            <p className="text-gray-500">Operating Hours</p>
            <p className="font-medium">
              {venue.openingTime} - {venue.closingTime}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Review;
