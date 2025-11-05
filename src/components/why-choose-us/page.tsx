"use client";
import React from "react";

const WhyChooseUs = () => {
  return (
    <div className="px-4 sm:px-6 md:px-10 lg:px-16 py-10 sm:py-16 bg-white">
      {/* Main Section Heading */}
      <h2 className="text-2xl sm:text-3xl md:text-4xl font-inter-bold text-gray-900 text-center mb-10 sm:mb-12">
        Why Choose Us
      </h2>

      {/* Image + Toggle Section */}
      <div className="flex flex-row flex-wrap md:flex-nowrap items-start justify-center gap-6 sm:gap-10 ml-0 md:ml-5">
        {/* Image Section */}
        <div className="w-full md:w-1/2 relative">
          <img
            src="/Choosepic.png"
            alt="Why Choose Us"
            className="rounded-xl shadow-lg transition-transform duration-500 hover:scale-105 object-cover w-full h-[250px] sm:h-[400px] md:h-[600px] lg:h-[750px] ml-0 md:ml-10"
          />
        </div>

        {/* Toggle Box Section */}
        <div className="w-full md:w-1/2 flex justify-start z-10">
          <div className="bg-black/50 bg-opacity-70 rounded-xl p-4 sm:p-6 md:p-8 text-white w-full md:w-[700px] h-auto md:h-[550px] z-10 -ml-0 md:-ml-6 md:mt-8 flex flex-col justify-between gap-4">
            {/* Block 1 */}
            <div className="flex items-start gap-3 sm:gap-4">
              <div className="h-10 w-10 sm:h-14 sm:w-14 bg-white rounded-full mt-1 flex items-center justify-center overflow-hidden">
                <img
                  src="/Vector.png"
                  alt="Icon"
                  className="h-6 w-6 sm:h-8 sm:w-8 object-contain"
                />
              </div>
              <div>
                <h3 className="text-base sm:text-xl md:text-2xl font-inter-semibold">
                  Simple Budgeting
                </h3>
                <p className="text-xs sm:text-sm md:text-base text-gray-200">
                  Guaranteed the best price for every booking
                </p>
              </div>
            </div>
            <hr className="border-gray-700" />

            {/* Block 2 */}
            <div className="flex items-start gap-3 sm:gap-4">
              <div className="h-10 w-10 sm:h-14 sm:w-14 bg-white rounded-full mt-1 flex items-center justify-center overflow-hidden">
                <img
                  src="/material.png"
                  alt="Icon"
                  className="h-6 w-6 sm:h-8 sm:w-8 object-contain"
                />
              </div>
              <div>
                <h3 className="text-base sm:text-xl md:text-2xl font-inter-semibold">
                  The perfect space
                </h3>
                <p className="text-xs sm:text-sm md:text-base text-gray-200">
                  Guaranteed the best price for every booking
                </p>
              </div>
            </div>
            <hr className="border-gray-700" />

            {/* Block 3 */}
            <div className="flex items-start gap-3 sm:gap-4">
              <div className="h-10 w-10 sm:h-14 sm:w-14 bg-gray-600 rounded-full mt-1 flex items-center justify-center overflow-hidden">
                <img
                  src="/bestprice.png"
                  alt="Icon"
                  className="h-6 w-6 sm:h-8 sm:w-8 object-contain"
                />
              </div>
              <div>
                <h3 className="text-base sm:text-xl md:text-2xl font-inter-semibold">
                  Cover your booking
                </h3>
                <p className="text-xs sm:text-sm md:text-base text-gray-200">
                  Guaranteed the best price for every booking
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WhyChooseUs;
