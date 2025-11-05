"use client";

import React, { useState } from "react";
import { useParams } from "next/navigation";
import { FaCalendarAlt, FaClock, FaWhatsapp } from "react-icons/fa";
import { useVenueDetails } from "@/src/hooks/useVenueDetails";
import { Carousel } from "primereact/carousel";
import RightBookingCard from "@/src/components/right-booking-card";
import { Button } from "@/src/components/common/Button";
import Overview from "@/src/components/Overview/page";
import Review from "@/src/components/Review/page";
import SimilarListings from "@/src/components/SimilarListings/page";
import Like from "@/src/components/common/Like";

const VenueDetail = () => {
  const { id } = useParams();
  // const router = useRouter();
  const { data: venue, isLoading } = useVenueDetails(id as string);
  const [activeTab, setActiveTab] = useState("overview");

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 animate-pulse">
        <div className="relative h-[400px] w-full bg-gray-300" />
        <div className="px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col lg:flex-row gap-8">
            <div className="w-full lg:w-2/3">
              <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
                <div className="flex justify-between items-start">
                  <div className="space-y-4">
                    <div className="h-8 w-64 +bg-gray-300 rounded" />
                    <div className="h-4 w-48 bg-gray-300 rounded" />
                  </div>
                  <div className="text-right">
                    <div className="h-6 w-16 bg-gray-300 rounded" />
                  </div>
                </div>
                <div className="flex gap-4 mt-6">
                  <div className="h-6 w-32 bg-gray-300 rounded" />
                  <div className="h-6 w-32 bg-gray-300 rounded" />
                </div>
              </div>
              <div className="bg-white rounded-lg shadow-sm">
                <div className="flex gap-8 px-6">
                  <div className="h-10 w-24 bg-gray-300 rounded" />
                  <div className="h-10 w-24 bg-gray-300 rounded" />
                </div>
                <div className="p-6">
                  <div className="space-y-4">
                    <div className="h-4 w-full bg-gray-300 rounded" />
                    <div className="h-4 w-3/4 bg-gray-300 rounded" />
                    <div className="h-4 w-1/2 bg-gray-300 rounded" />
                  </div>
                </div>
              </div>
            </div>
            <div className="w-full lg:w-1/3">
              <div className="bg-white rounded-lg shadow-sm p-6">
                <div className="space-y-4">
                  <div className="h-8 w-full bg-gray-300 rounded" />
                  <div className="h-32 w-full bg-gray-300 rounded" />
                  <div className="h-10 w-full bg-gray-300 rounded" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!venue) return <div>Venue not found</div>;

  const responsiveOptions = [
    {
      breakpoint: "1024px",
      numVisible: 1,
      numScroll: 1
    },
    {
      breakpoint: "600px",
      numVisible: 1,
      numScroll: 1
    },
    {
      breakpoint: "480px",
      numVisible: 1,
      numScroll: 1
    }
  ];

  const imageTemplate = (photo: string) => {
    return (
      <img
        src={photo}
        alt={venue.venueName}
        className="w-full h-[300px] sm:h-[400px] lg:h-[550px] object-cover rounded-lg"
      />
    );
  };

  return (
    <div className="min-h-screen bg-gray-50 pt-[30px]">
      <div className="flex flex-col lg:flex-row gap-6 lg:px-8">
        {/* Image Carousel */}
        <div className="w-full lg:w-2/3">
          <Carousel
            value={[venue?.venueBannerImage, ...venue.venuePhotos]}
            itemTemplate={imageTemplate}
            numVisible={1}
            numScroll={1}
            responsiveOptions={responsiveOptions}
            showIndicators={false}
            className="rounded-lg"
          />
        </div>

        {/* Right Info Box */}
        <div className="bg-white relative rounded-lg shadow-sm p-6 mb-6">
          <div className="flex justify-between absolute top-4 right-4 items-center mb-4">
            <Like like={venue?.addToWishList} id={venue._id} />
          </div>
          <h4 className="text-xl font-semibold">Features Included</h4>
          <div className="grid grid-cols-3 sm:grid-cols-5 mt-5 gap-4 text-center">
            {[
              { label: "Stay", icon: "/Hotel.png" },
              { label: "Meals", icon: "/Bell.png" },
              { label: "Sightseeing", icon: "/Binoculars.png" },
              { label: "Guide", icon: "/Guide.png" },
              { label: "Transfers", icon: "/Car.png" }
            ].map(({ label, icon }) => (
              <div key={label} className="flex flex-col items-center">
                <img src={icon} alt={label} className="w-10 h-10 mb-1" />
                <span className="text-sm">{label}</span>
              </div>
            ))}
          </div>
          <hr className="my-4" />
          <RightBookingCard venue={venue} />
          {/* <div className="flex flex-col sm:flex-row gap-4 mt-6">
            <Button
              className="bg-[#E18E47] text-white text-lg rounded-lg py-2 px-4 w-full sm:w-[50%]"
              onClick={() => router.push(`/visit-now/${venue._id}`)}
            >
              Schedule Visit
            </Button>
            <button
              className="bg-[#E18E47] text-white text-lg rounded-lg py-2 px-4 w-full sm:w-[50%]"
              onClick={() => router.push(`/booking/${venue._id}`)}
            >
              Book Now
            </button>
          </div> */}
        </div>
      </div>

      <div className="px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          <div className="w-full lg:w-2/3">
            <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
              <div className="flex justify-between items-start">
                <div>
                  <h1 className="text-3xl font-semibold text-gray-900">
                    {venue.venueName}
                  </h1>
                  <p className="text-gray-600 mt-2">{venue.venueAddress}</p>
                </div>
              </div>
              <div className="flex flex-wrap gap-4 mt-6">
                <div className="flex items-center gap-2 text-gray-600">
                  <FaClock />
                  <span>
                    {venue.openingTime} - {venue.closingTime}
                  </span>
                </div>
                <div className="flex items-center gap-2 text-gray-600">
                  <FaCalendarAlt />
                  <span>{venue.availability}</span>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-sm">
              <div className="flex gap-8 px-6">
                {["overview", "reviews"].map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`py-4 px-2 border-b-2 font-medium text-sm transition-colors ${
                      activeTab === tab
                        ? "border-[#E18E47] text-[#E18E47]"
                        : "border-transparent text-gray-500 hover:text-gray-700"
                    }`}
                  >
                    {tab.charAt(0).toUpperCase() + tab.slice(1)}
                  </button>
                ))}
              </div>
              <div className="p-6">
                {activeTab === "overview" ? (
                  <Overview venue={venue} />
                ) : (
                  <Review venue={venue} />
                )}
              </div>
            </div>
          </div>
          <div className="">
            <div className="flex lg:flex-row flex-col gap-2 justify-between">
              <Button
                className="bg-white gap-1 item-center !text-[#E18E47] text-lg rounded-lg py-2 px-4 w-[fit-content] sm:w-[fit-content] border border-[#E18E47] hover:bg-white hover:text-white"
                onClick={() => {}}
              >
                <FaCalendarAlt />
                {new Date(venue.createdAt).toDateString()}
              </Button>
              <Button
                className="bg-[#f8e5ca] gap-1 item-center !text-[#E18E47] text-lg rounded-lg py-2 px-4 w-[fit-content] sm:w-[fit-content] hover:bg-[#f8e5ca] hover:text-white"
                onClick={() => {
                  const shareText = `Check out this venue: ${venue.venueName} - ${venue.venueAddress}`;
                  const shareUrl = `https://wa.me/?text=${encodeURIComponent(
                    shareText
                  )}`;
                  window.open(shareUrl, "_blank");
                }}
              >
                <FaWhatsapp />
                Share with WhatsApp
              </Button>
            </div>
            <div>
              <h2 className="text-2xl font-semibold my-6">Similar Venues</h2>
              <SimilarListings id={venue?._id} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VenueDetail;
