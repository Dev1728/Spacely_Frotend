"use client";
import React, { useState, useEffect } from "react";
import { FaMapMarkerAlt } from "react-icons/fa";

const TrustCarousel = () => {
  const [currentCardIndex, setCurrentCardIndex] = useState(0);
  const [cardsPerSlide, setCardsPerSlide] = useState(4);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 640) {
        setCardsPerSlide(1); // For mobile screens
      } else if (window.innerWidth < 1024) {
        setCardsPerSlide(2); // Tablets
      } else if (window.innerWidth < 1280) {
        setCardsPerSlide(3); // Medium screens
      } else {
        setCardsPerSlide(4); // Large screens
      }
      setCurrentCardIndex(0);
    };

    handleResize(); // Initial setup
    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const cardData = [
    {
      image: "/trustus/trustus1.png",
      name: "Soumyadip Jane",
      location: "Kolkata"
    },
    {
      image: "/trustus/trustus2.png",
      name: "Soumyadip Jane",
      location: "Kolkata"
    },
    {
      image: "/trustus/trustus3.png",
      name: "Soumyadip Jane",
      location: "Kolkata"
    },
    {
      image: "/trustus/trustus4.png",
      name: "Soumyadip Jane",
      location: "Kolkata"
    },
    { image: "/card5.jpg", name: "Soumyadip Jane", location: "Kolkata" },
    { image: "/card6.jpg", name: "Soumyadip Jane", location: "Kolkata" },
    { image: "/card7.jpg", name: "Soumyadip Jane", location: "Kolkata" },
    { image: "/card8.jpg", name: "Soumyadip Jane", location: "Kolkata" },
    { image: "/card9.jpg", name: "Soumyadip Jane", location: "Kolkata" },
    { image: "/card10.jpg", name: "Soumyadip Jane", location: "Kolkata" }
  ];

  const maxIndex = Math.max(0, cardData.length - cardsPerSlide);

  const handleNextCard = () => {
    setCurrentCardIndex((prev) => Math.min(prev + cardsPerSlide, maxIndex));
  };

  const handlePrevCard = () => {
    setCurrentCardIndex((prev) => Math.max(prev - cardsPerSlide, 0));
  };

  const totalSlides = Math.ceil(cardData.length / cardsPerSlide);
  const activeSlide = Math.floor(currentCardIndex / cardsPerSlide);

  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-blue-50 to-purple-100 text-gray-800">
      <div className="px-4 sm:px-6 md:px-8 py-8 sm:py-10 md:py-12 text-center">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-black mb-3 sm:mb-4">
          Over 1000+ People Trust Us
        </h2>
        <p className="text-base sm:text-lg md:text-xl text-gray-700 font-inter-medium mb-6 sm:mb-8">
          Creating memories, Together
        </p>

        <div className="relative">
          <div
            className={`grid grid-cols-1 sm:grid-cols-2 md:grid-cols-${cardsPerSlide} gap-4 sm:gap-6 overflow-hidden transition-all duration-500`}
          >
            {cardData
              .slice(currentCardIndex, currentCardIndex + cardsPerSlide)
              .map((card, index) => (
                <div
                  key={index}
                  className="bg-white rounded-xl shadow-lg overflow-hidden transform transition duration-300 hover:scale-105 hover:shadow-2xl relative group"
                >
                  <div className="w-full h-[400px] sm:h-[500px] md:h-[600px] relative">
                    <img
                      src={card.image}
                      alt={card.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-white z-10">
                      <div>
                        <h3 className="text-lg font-inter-semibold">
                          {card.name}
                        </h3>
                        <div className="flex items-center gap-2 mt-1">
                          <FaMapMarkerAlt className="text-orange-500" />
                          <span className="text-sm sm:text-base">
                            {card.location}
                          </span>
                        </div>
                      </div>
                      <img
                        src="/play.png"
                        alt="Play Icon"
                        className="w-8 h-8 sm:w-10 sm:h-10 object-contain transform transition-transform duration-300 group-hover:scale-110"
                      />
                    </div>
                  </div>
                </div>
              ))}
          </div>

          {/* Arrows */}
          {currentCardIndex > 0 && (
            <button
              className="absolute top-1/2 left-0 transform -translate-y-1/2 text-3xl text-black cursor-pointer z-10 px-2 sm:px-4 hover:scale-110 transition-transform duration-300"
              onClick={handlePrevCard}
              aria-label="Previous slide"
            >
              &#10094;
            </button>
          )}
          {currentCardIndex + cardsPerSlide < cardData.length && (
            <button
              className="absolute top-1/2 right-0 transform -translate-y-1/2 text-3xl text-black cursor-pointer z-10 px-2 sm:px-4 hover:scale-110 transition-transform duration-300"
              onClick={handleNextCard}
              aria-label="Next slide"
            >
              &#10095;
            </button>
          )}

          {/* Dots */}
          <div className="absolute bottom-[-30px] left-1/2 transform -translate-x-1/2 flex gap-2 z-10">
            {Array.from({ length: totalSlides }).map((_, index) => (
              <button
                key={index}
                className={`h-3 w-3 rounded-full transition-all duration-300 ${
                  index === activeSlide
                    ? "bg-black scale-110"
                    : "bg-gray-400 hover:bg-gray-600"
                }`}
                onClick={() => setCurrentCardIndex(index * cardsPerSlide)}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TrustCarousel;
