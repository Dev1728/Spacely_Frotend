import React from "react";

export default function BlogDetails() {
  return (
    <div className="max-w-[1277px] mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 md:py-12">
      <div className="space-y-4 sm:space-y-6">
        {/* Blog Header */}
        <div className="space-y-3 sm:space-y-4">
          <div className="flex items-center gap-2 text-gray-600 text-sm sm:text-base">
            <span className="font-medium">Featured</span>
            <span>•</span>
            <span>Spacely</span>
          </div>

          <div className="text-gray-500 text-sm sm:text-base">
            5th April 2025
          </div>

          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold tracking-tight">
            Discover The Best Spaces
            <br className="hidden sm:block" />
            With Spacely
          </h1>
        </div>

        {/* Featured Image */}
        <div className="mt-6 sm:mt-8 relative rounded-lg sm:rounded-2xl overflow-hidden">
          <img
            src="/blog-banner.png"
            alt="Cozy outdoor seating area with string lights and fire pit"
            className="w-full h-[200px] sm:h-[300px] md:h-[400px] lg:h-[500px] object-cover"
          />
        </div>

        {/* Blog Content */}
        <div className="max-w-3xl mx-auto mt-8 sm:mt-12 space-y-4 sm:space-y-6 text-base sm:text-lg leading-relaxed">
          <p className="text-gray-800">
            Experience the magic of extraordinary venues that transform ordinary
            gatherings into unforgettable memories. From intimate garden
            settings to grand ballrooms, discover spaces that speak to your
            vision.
          </p>

          <p className="text-gray-800">
            Our curated collection features venues with character, each telling
            its own unique story through thoughtful design, ambient lighting,
            and carefully crafted atmospheres that set the perfect mood for any
            occasion.
          </p>

          <h2 className="text-xl sm:text-2xl font-bold mt-6 sm:mt-8 mb-3 sm:mb-4">
            Creating Memorable Experiences
          </h2>

          <p className="text-gray-800">
            Whether you&apos;re planning a cozy evening under the stars or an
            elegant celebration, find the perfect backdrop for your next event.
            Our spaces come alive with features like:
          </p>

          <ul className="list-disc pl-4 sm:pl-6 space-y-2 text-gray-800">
            <li>Ambient outdoor lighting and fire features</li>
            <li>Comfortable seating arrangements</li>
            <li>Versatile entertainment areas</li>
            <li>Beautiful landscaping and natural elements</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
