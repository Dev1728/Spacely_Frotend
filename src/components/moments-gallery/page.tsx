"use client";
import React, { useEffect, useRef } from "react";

const MomentsGallery = () => {
  const rowRefs = {
    row1: useRef<HTMLDivElement>(null),
    row2: useRef<HTMLDivElement>(null),
    row3: useRef<HTMLDivElement>(null)
  };

  // Auto-scroll logic
  useEffect(() => {
    const scrollRows = Object.values(rowRefs);

    const interval = setInterval(() => {
      scrollRows.forEach((ref) => {
        if (!ref.current) return;

        const container = ref.current;
        const scrollAmount = container.firstElementChild?.clientWidth || 0;
        const isAtEnd =
          container.scrollLeft + container.clientWidth >=
          container.scrollWidth - 10;

        if (isAtEnd) {
          container.scrollTo({ left: 0, behavior: "smooth" });
        } else {
          container.scrollBy({ left: scrollAmount, behavior: "smooth" });
        }
      });
    }, 3000); // scroll every 3s

    return () => clearInterval(interval);
  }, []);

  const renderImage = (frame: string, bg = "bg-white") => (
    <div
      key={frame}
      className={`shrink-0 snap-start ${bg} rounded-xl shadow-lg overflow-hidden transform transition duration-300 hover:scale-105 hover:shadow-2xl w-[85%] sm:w-auto mx-auto`}
    >
      <div className="aspect-[4/3] relative group">
        <img
          src={`/moment/${frame}.png`}
          alt={frame}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>
    </div>
  );

  const row1 = ["Frame1", "Frame2", "Frame3", "Frame4"];
  const row2 = ["Frame5", "Frame12", "Frame7"];
  const row3 = ["Frame8", "Frame9", "Frame10", "Frame11"];

  return (
    <div className="bg-black px-4 sm:px-6 md:px-8 lg:px-12 py-8 sm:py-10 md:py-12 text-center">
      <h2 className="text-xl sm:text-2xl md:text-3xl font-semibold tracking-wide mb-6 sm:mb-8 text-white">
        Moments Captured by Us
      </h2>

      {/* Row 1 */}
      <div className="hidden sm:grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 mb-8 sm:mb-10">
        {row1.map((frame) => renderImage(frame))}
      </div>
      <div
        ref={rowRefs.row1}
        className="sm:hidden flex overflow-x-auto snap-x scroll-smooth gap-4 mb-8 no-scrollbar px-2"
      >
        {row1.map((frame) => renderImage(frame))}
      </div>

      {/* Row 2 */}
      <div className="hidden sm:grid grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6 mb-8 sm:mb-10">
        {row2.map((frame) => renderImage(frame, "bg-black"))}
      </div>
      <div
        ref={rowRefs.row2}
        className="sm:hidden flex overflow-x-auto snap-x scroll-smooth gap-4 mb-8 no-scrollbar px-2"
      >
        {row2.map((frame) => renderImage(frame, "bg-black"))}
      </div>

      {/* Row 3 */}
      <div className="hidden sm:grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
        {row3.map((frame) => renderImage(frame))}
      </div>
      <div
        ref={rowRefs.row3}
        className="sm:hidden flex overflow-x-auto snap-x scroll-smooth gap-4 no-scrollbar px-2"
      >
        {row3.map((frame) => renderImage(frame))}
      </div>
    </div>
  );
};

export default MomentsGallery;
