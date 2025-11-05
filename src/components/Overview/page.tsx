"use client";
import React from "react";
import { VenueDetailsResponse } from "@/src/types/eventSpace";
import { FaMapMarkerAlt, FaUsers } from "react-icons/fa";

interface OverviewProps {
  venue: VenueDetailsResponse;
}

const Overview = ({ venue }: OverviewProps) => {
  return (
    <div className="space-y-8">
      {/* Description */}
      <div>
        <h3 className="text-xl font-semibold mb-4">Description</h3>
        <p className="text-gray-600 leading-relaxed">
          {venue.venueDescription}
        </p>
      </div>

      {/* Capacity */}
      <div>
        <h3 className="text-xl font-semibold mb-4">Capacity</h3>
        <div className="flex gap-8">
          <div className="flex items-center gap-3">
            <FaUsers className="text-[#E18E47] text-xl" />
            <div>
              <p className="text-sm text-gray-500">Minimum</p>
              <p className="font-medium">{venue.venueMinCapacity} People</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <FaUsers className="text-[#E18E47] text-xl" />
            <div>
              <p className="text-sm text-gray-500">Maximum</p>
              <p className="font-medium">{venue.venueMaxCapacity} People</p>
            </div>
          </div>
        </div>
      </div>

      {/* Location */}
      <div>
        <h3 className="text-xl font-semibold mb-4">Location</h3>
        <div className="flex items-start gap-3">
          <FaMapMarkerAlt className="text-[#E18E47] text-xl mt-1" />
          <div>
            <p className="text-gray-600 mb-2">{venue.venueAddress}</p>
            <a
              href={venue.googleMapLink}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#E18E47] hover:underline text-sm"
            >
              View on Map
            </a>
          </div>
        </div>
      </div>

      {/* Photos */}
      {/* {venue.venuePhotos.length > 0 && (
        <div>
          <h3 className="text-xl font-semibold mb-4">Photos</h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            {venue.venuePhotos.map((photo, index) => (
              <img
                key={index}
                src={photo}
                alt={`${venue.venueName} - Photo ${index + 1}`}
                className="w-full h-48 object-cover rounded-lg"
              />
            ))}
          </div>
        </div>
      )} */}

      {/* Videos */}
      {venue.venueVideos.length > 0 && (
        <div>
          <h3 className="text-xl font-semibold mb-4">Videos</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {venue.venueVideos.map((video, index) => (
              <video
                key={index}
                controls
                className="w-full rounded-lg"
                poster={venue.venueBannerImage}
              >
                <source src={video} type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default Overview;
