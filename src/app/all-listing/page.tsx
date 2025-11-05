"use client";
import CarouselComponent from "@/src/components/all-listing/carousel-componet";
import Heading from "@/src/components/all-listing/headings";
import { useCategoryWiseListing } from "@/src/hooks/useCategoryWiseListing";
import React from "react";

export default function AllListing() {
  const { data: categoryData, isLoading } = useCategoryWiseListing();

  if (isLoading) {
    return (
      <div className="w-full h-screen flex justify-center items-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900"></div>
      </div>
    );
  }

  const categories = categoryData?.categories || [];

  // Sort alphabetically by categoryName (case insensitive)
  const sortedCategories = [...categories].sort((a, b) =>
    a.categoryName.localeCompare(b.categoryName, undefined, {
      sensitivity: "base"
    })
  );

  const nonEmptyCategories = sortedCategories.filter(
    (cat) => cat.spaces.length > 0
  );

  return (
    <div className="w-full px-4 sm:px-6 md:px-8 lg:px-12 py-8 md:py-12 max-w-[1690px] mx-auto bg-[#fefefe]">
      {nonEmptyCategories.map((category) => (
        <CarouselComponent
          key={category._id}
          items={category.spaces}
          title={category.categoryName}
          subtitle={category.spaces.length > 3 ? "Top Rated" : undefined}
          numVisibleDesktop={5}
          className="w-full"
        />
      ))}

      <div>
        <div className="text-center text-[#AE4A84] text-[14px] md:text-[16px] lg:text-[18px] font-inter-semibold">
          Explore
        </div>
        <Heading title="Handpicked for you" />
        <CarouselComponent
          items={nonEmptyCategories.flatMap((cat) => cat.spaces).slice(0, 10)}
          numVisibleDesktop={5}
          className="w-full"
          bookingButton={true}
        />
      </div>
    </div>
  );
}
