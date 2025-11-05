import BlogBanner from "@/src/components/blogs/blog-banner";
import BlogCard from "@/src/components/blogs/blog-card";
import { Button } from "@/src/components/common/Button";
import React from "react";

export default function Blogs() {
  const blogCards = Array(5).fill(null);

  return (
    <div className="max-w-[1277px] mx-auto px-4 sm:px-6 lg:px-8">
      <BlogBanner />
      <div className="mt-8 sm:mt-12">
        <div className="flex justify-between items-center gap-4 sm:gap-0">
          <div className="text-[28px] sm:text-[32px] lg:text-[40px] font-inter-bold">
            Featured
          </div>
          <Button variant="primary" className="w-fit sm:w-auto">
            View Articles
          </Button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6 mt-6 sm:mt-8">
          {blogCards.map((_, index) => (
            <BlogCard key={index} />
          ))}
        </div>
      </div>
      <div className="mt-12 sm:mt-16 lg:mt-[100px]">
        <div className="flex justify-between items-center gap-4 sm:gap-0">
          <div className="text-[28px] sm:text-[32px] lg:text-[40px] font-inter-bold">
            Featured
          </div>
          <Button variant="primary" className="w-fit sm:w-auto">
            View Articles
          </Button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6 mt-6 sm:mt-8">
          {blogCards.map((_, index) => (
            <BlogCard key={index} />
          ))}
        </div>
      </div>
      <div className="mt-12 sm:mt-16 lg:mt-[100px] mb-12 sm:mb-16 lg:mb-[100px]">
        <div className="flex justify-between items-center gap-4 sm:gap-0">
          <div className="text-[28px] sm:text-[32px] lg:text-[40px] font-inter-bold">
            Featured
          </div>
          <Button variant="primary" className="w-fit sm:w-auto">
            View Articles
          </Button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6 mt-6 sm:mt-8">
          {blogCards.map((_, index) => (
            <BlogCard key={index} />
          ))}
        </div>
      </div>
    </div>
  );
}
