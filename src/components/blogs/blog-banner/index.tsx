import React from "react";

export default function BlogBanner() {
  return (
    <div className="relative p-4 sm:p-6 md:p-[83px] bg-gradient-to-b from-white to-gray-50">
      <div className="flex flex-col md:flex-row justify-between items-center gap-6 sm:gap-8 md:gap-16">
        <div className="max-w-[600px] text-center md:text-left">
          <h1 className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight text-black mb-4 sm:mb-6">
            If Venues <br className="hidden sm:block" /> Could Talk
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-gray-700 mb-6 sm:mb-8 max-w-[90%] mx-auto md:mx-0">
            Discover the stories behind extraordinary event spaces and the
            unforgettable moments they&apos;ve witnessed.
          </p>
        </div>
        <div className="relative w-full md:w-auto">
          <div className="absolute -inset-2 bg-white/50 rounded-3xl blur-sm -z-10"></div>
          <img
            src="/blog-banner.png"
            alt="Blog Banner"
            className="w-full max-w-[500px] h-auto rounded-2xl sm:rounded-3xl object-cover shadow-xl mx-auto"
          />
        </div>
      </div>
    </div>
  );
}
