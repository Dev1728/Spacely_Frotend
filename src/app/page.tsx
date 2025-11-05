"use client";
import React, { useEffect, useState } from "react";
import "react-datepicker/dist/react-datepicker.css";
import DiscoverSection from "../components/discover-section/page";
import WhyChooseUs from "../components/why-choose-us/page";
import MomentsGallery from "../components/moments-gallery/page";
import TrustCarousel from "../components/trust-carousel/page";
import FAQSection from "../components/faq-section/page";
import { SearchForm } from "../components/search-form";

const Home = () => {
  const images = ["/home1.png", "/home1.png", "/home1.png"];
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setTimeout(() => {
        setCurrentIndex((prevIndex) =>
          prevIndex === images.length - 1 ? 0 : prevIndex + 1
        );
      }, 500);
    }, 3000);

    return () => clearInterval(interval);
  }, [images.length]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-white text-gray-800 mt-[-100px]">
      <div
        className="h-[100vh] w-full bg-cover bg-center relative flex flex-col justify-center items-center gap-6 px-4 text-white transition-all duration-700 before:absolute before:inset-0 before:bg-black/40 before:z-10"
        style={{ backgroundImage: `url('${images[currentIndex]}')` }}
      >
        <div className="relative z-20 text-center max-w-3xl mx-auto">
          <h2 className="text-white text-3xl md:text-4xl font-extrabold mb-4 text-center tracking-wide leading-snug">
            <span className="block">Craft within walls of</span>
            <span className="block text-4xl md:text-5xl font-inter-bold mt-1 bg-gradient-to-r from-[#E18E47] to-[#D37D36] bg-clip-text text-transparent">
              Artistry
            </span>
          </h2>
          <p className="text-white/90 text-lg md:text-xl mt-4 max-w-2xl mx-auto">
            Discover the perfect venue for your next event. From intimate
            gatherings to grand celebrations.
          </p>
        </div>

        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-2 z-20">
          {images.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`h-3 w-3 rounded-full transition-all duration-300 ${
                index === currentIndex
                  ? "bg-white scale-110"
                  : "bg-white/50 hover:bg-white/75"
              }`}
            />
          ))}
        </div>

        <div className="z-20 flex justify-center items-center w-full">
          <SearchForm />
        </div>
      </div>
      <DiscoverSection />
      <WhyChooseUs />
      <MomentsGallery />
      <TrustCarousel />
      <FAQSection />
    </div>
  );
};

export default Home;
