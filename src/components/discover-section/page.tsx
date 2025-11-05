"use client";
import React from "react";
import { Button } from "@/src/components/common/Button";
import { useRouter } from "next/navigation";

const DiscoverSection = () => {
  const router = useRouter();
  const venueCards = [
    { title: "Gathering", image: "/venues/gathering.png" },
    { title: "Corporate", image: "/venues/corporate.png" },
    { title: "Podcast", image: "/venues/podcast.png" },
    { title: "Corporate Events", image: "/venues/corporateevent.png" }
  ];

  return (
    <>
      {/* Section Heading */}
      <div className="px-4 sm:px-6 md:px-8 py-8 sm:py-10 text-center bg-gradient-to-r from-white via-blue-50 to-purple-100 rounded-xl shadow-lg mx-2 sm:mx-4 md:mx-8">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-wide leading-snug mb-3 sm:mb-4 mt-2 sm:mt-5">
          <span className="text-orange-500">Discover </span>
          <span className="text-black">
            the perfect venue for every Meetups or Creations
          </span>
        </h2>
        <p className="text-base sm:text-lg md:text-2xl text-gray-700 font-inter-medium mt-1 sm:mt-2">
          you create ideas, we provide area
        </p>
      </div>

      {/* Cards Section */}
      <div className="px-2 sm:px-4 md:px-8 py-6 sm:py-10 mt-4 sm:mt-5">
        {/* Mobile: Horizontal Scroll (3 cards minimum) */}
        <div className="flex md:hidden gap-3 sm:gap-4 overflow-x-auto no-scrollbar pb-4 snap-x snap-mandatory -mx-2 sm:-mx-4 px-2 sm:px-4">
          {venueCards.map((item, index) => (
            <div
              key={index}
              className="min-w-[45%] sm:min-w-[40%] max-w-[50%] sm:max-w-[45%] flex-shrink-0 relative rounded-xl shadow-xl overflow-hidden transform transition duration-300 hover:scale-105 hover:shadow-2xl h-[200px] sm:h-[250px] snap-center"
            >
              <img
                src={item.image}
                alt={item.title}
                className="absolute inset-0 w-full h-full object-cover z-0 transition-transform duration-500 hover:scale-110"
              />
              <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-full text-center p-3 sm:p-4 z-10 bg-gradient-to-t from-black/80 via-black/50 to-transparent">
                <h3 className="text-white text-sm sm:text-base font-bold">
                  {item.title}
                </h3>
              </div>
              <div className="absolute inset-0 bg-black/30 z-[1] hover:bg-black/20 transition-colors duration-300" />
            </div>
          ))}
        </div>

        {/* Desktop: 4-column Grid */}
        <div className="hidden md:grid grid-cols-4 gap-6">
          {venueCards.map((item, index) => (
            <div
              key={index}
              className="relative rounded-xl shadow-xl overflow-hidden transform transition duration-300 hover:scale-105 hover:shadow-2xl h-[300px] group"
            >
              <img
                src={item.image}
                alt={item.title}
                className="absolute inset-0 w-full h-full object-cover z-0 transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-full text-center p-4 z-10 bg-gradient-to-t from-black/80 via-black/50 to-transparent">
                <h3 className="text-white text-2xl font-bold">{item.title}</h3>
              </div>
              <div className="absolute inset-0 bg-black/30 z-[1] group-hover:bg-black/20 transition-colors duration-300" />
            </div>
          ))}
        </div>
      </div>

      <div className="text-center pb-8 sm:pb-12">
        <Button
          onClick={() => router.push("/all-listing")}
          variant="primary"
          className="bg-[#FF851B] text-white font-inter-semibold px-6 sm:px-8 py-2.5 sm:py-3 rounded-full hover:scale-110 transition-all duration-300 hover:shadow-lg hover:shadow-[#FF851B]/20 text-sm sm:text-base"
        >
          See All
        </Button>
      </div>
    </>
  );
};

export default DiscoverSection;
