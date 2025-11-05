import React from "react";
import { Button } from "../common/Button";
import { formatCurrency } from "@/src/utils/formatCurrency";
import { VenueDetailsResponse } from "@/src/types/eventSpace";
import { useRouter } from "next/navigation";
import { handleAuthenticatedAction } from "@/src/utils/authUtils";

export default function RightBookingCard({
  venue
}: {
  venue: VenueDetailsResponse;
}) {
  const router = useRouter();

  const handleScheduleVisit = () => {
    handleAuthenticatedAction(
      () => router.push(`/visit-now/${venue._id}`),
      "Please login to schedule a visit"
    );
  };

  const handleBookNow = () => {
    handleAuthenticatedAction(
      () => router.push(`/booking/${venue._id}`),
      "Please login to book this venue"
    );
  };

  return (
    <div className="w-full">
      <div className="sticky top-[107px]">
        <h3 className="text-xl font-semibold mb-4">Pricing Options</h3>

        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <span className="text-gray-600">Per Day</span>
            <span className="text-lg font-semibold">
              {venue.pricePerDay ? formatCurrency(venue.pricePerDay) : "N/A"}
            </span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-gray-600">Per Hour</span>
            <span className="text-lg font-semibold">
              {venue.pricePerHour ? formatCurrency(venue.pricePerHour) : "N/A"}
            </span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-gray-600">Per Plate</span>
            <span className="text-lg font-semibold">
              {venue.pricePerPlate
                ? formatCurrency(venue.pricePerPlate)
                : "N/A"}
            </span>
          </div>
          <div className="flex justify-between items-center pt-2 border-t">
            <span className="text-gray-600">Token Amount</span>
            <span className="text-lg font-semibold text-[#E18E47]">
              {formatCurrency(venue.tokenAmount)}
            </span>
          </div>
        </div>

        {/* <div className="mt-6 space-y-4">
          <Button
            className="w-full bg-[#E18E47] text-white py-2 rounded-lg hover:bg-[#d17c35]"
            onClick={handleScheduleVisit}
          >
            Schedule Visit
          </Button>
          <Button
            className="w-full bg-[#E18E47] text-white py-2 rounded-lg hover:bg-[#d17c35]"
            onClick={handleBookNow}
          >
            Book Now
          </Button>
        </div> */}

        <div className="mt-6">
          <h4 className="font-medium mb-3">Amenities</h4>
          <div className="grid grid-cols-2 gap-3">
            {venue.amenities.map((amenity) => (
              <div
                key={amenity}
                className="flex items-center gap-2 text-sm text-gray-600"
              >
                <span className="w-2 h-2 bg-[#E18E47] rounded-full"></span>
                {amenity}
              </div>
            ))}
          </div>
        </div>
        {/* <h3 className="text-xl font-semibold mb-4 mt-6">Pricing Options</h3> */}
        {/* <div className="flex gap-4">
          <div className="flex flex-col">
            <span className="text-lg text-[#27AE60] font-semibold">
              {formatCurrency(venue?.pricePerDay)}
            </span>
            <span className="text-xs text-gray-500">per day</span>
          </div>
          {venue?.pricePerHour && (
            <div className="flex flex-col">
              <span className="text-lg text-[#27AE60] font-semibold">
                {formatCurrency(venue?.pricePerHour)}
              </span>
              <span className="text-xs text-gray-500">per hour</span>
            </div>
          )}
          {venue?.pricePerPlate && (
            <div className="flex flex-col">
              <span className="text-lg text-[#27AE60] font-semibold">
                {formatCurrency(venue?.pricePerPlate)}
              </span>
              <span className="text-xs text-gray-500">per plate</span>
            </div>
          )}
          <div className="flex flex-col">
            <span className="text-lg text-[#27AE60] font-semibold">
              {formatCurrency(venue.tokenAmount)}
            </span>
            <span className="text-xs text-gray-500">Token Amount</span>
          </div>
        </div> */}
        {/* <div className="flex justify-between items-center pt-2 mt-3">
          <span className="text-gray-600">Token Amount</span>
          <span className="text-lg font-semibold text-[#E18E47]">
            {formatCurrency(venue.tokenAmount)}
          </span>
        </div> */}

        <div className="flex mt-6 gap-3">
          <Button
            className="w-full bg-[white] !text-[#E18E47] py-2 rounded-lg border border-[#E18E47] hover:bg-white"
            onClick={handleScheduleVisit}
          >
            Schedule Visit
          </Button>
          <Button
            className="w-full bg-[#E18E47] text-white py-2 rounded-lg hover:bg-[#d17c35]"
            onClick={handleBookNow}
          >
            Book Now
          </Button>
        </div>
      </div>
    </div>
  );
}
