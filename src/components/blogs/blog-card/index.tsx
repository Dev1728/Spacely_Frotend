"use client";
import { useRouter } from "next/navigation";
import React from "react";

export default function BlogCard() {
  const router = useRouter();
  return (
    <div
      className="w-full cursor-pointer hover:opacity-90 transition-opacity"
      onClick={() => router.push("/blog-details")}
    >
      <div className="relative aspect-[4/3] overflow-hidden rounded-lg">
        <img
          src="/blog-image.png"
          alt="blog-image"
          className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
        />
      </div>
      <div className="mt-3 sm:mt-4">
        <div className="text-[14px] sm:text-[16px] text-[#00000099]">
          9th april 2025
        </div>
        <div className="text-[16px] sm:text-[20px] mt-2 sm:mt-3 font-inter-semibold line-clamp-2">
          Discover The Best Spaces with Spacely
        </div>
      </div>
    </div>
  );
}
