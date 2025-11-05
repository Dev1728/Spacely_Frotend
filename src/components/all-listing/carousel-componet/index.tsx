"use client";
import React, { useRef, useState, useEffect } from "react";
import { Carousel } from "primereact/carousel";
import Cards from "../cards";
import Heading from "../headings";
import { WishlistVenue } from "@/src/hooks/useCategoryWiseListing";

interface CarouselComponentProps {
  items: WishlistVenue[];
  title?: string;
  subtitle?: string;
  numVisibleDesktop?: number;
  className?: string;
  rows?: number;
  bookingButton?: boolean;
}

export default function CarouselComponent({
  items,
  title,
  subtitle,
  numVisibleDesktop = 5,
  className = "",
  rows = 1,
  bookingButton
}: CarouselComponentProps) {
  const carouselRef = useRef(null);
  const [currentPage, setCurrentPage] = useState(0);
  const [currentNumVisible, setCurrentNumVisible] = useState(numVisibleDesktop);

  const numScroll = 1;

  // Split items into rows
  const itemRows = React.useMemo(() => {
    if (rows <= 1) return [items];

    const result: WishlistVenue[][] = [];
    const itemsPerRow = Math.ceil(items.length / rows);

    for (let i = 0; i < rows; i++) {
      const startIdx = i * itemsPerRow;
      const endIdx = Math.min(startIdx + itemsPerRow, items.length);
      if (startIdx < items.length) {
        result.push(items.slice(startIdx, endIdx));
      }
    }

    return result;
  }, [items, rows]);

  const responsiveOptions = [
    {
      breakpoint: "1500px",
      numVisible: 4,
      numScroll: 1
    },
    {
      breakpoint: "1400px",
      numVisible: 3,
      numScroll: 1
    },
    {
      breakpoint: "1024px",
      numVisible: 3,
      numScroll: 1
    },
    {
      breakpoint: "768px",
      numVisible: 2,
      numScroll: 1
    },
    {
      breakpoint: "560px",
      numVisible: 1,
      numScroll: 1
    }
  ];

  useEffect(() => {
    const updateVisibleItems = () => {
      const width = window.innerWidth;

      if (width <= 560) {
        setCurrentNumVisible(1);
      } else if (width <= 768) {
        setCurrentNumVisible(2);
      } else if (width <= 1024) {
        setCurrentNumVisible(3);
      } else if (width <= 1200) {
        setCurrentNumVisible(4);
      } else {
        setCurrentNumVisible(numVisibleDesktop);
      }
    };

    updateVisibleItems();
    window.addEventListener("resize", updateVisibleItems);

    return () => {
      window.removeEventListener("resize", updateVisibleItems);
    };
  }, [numVisibleDesktop]);

  const onPageChange = (e: { page: number }) => {
    setCurrentPage(e.page);
  };

  const propertyTemplate = (venue: WishlistVenue) => {
    return (
      <div className="mx-[5px]">
        <Cards venue={venue} bookingButton={bookingButton} />
      </div>
    );
  };

  return (
    <div className={`${className} px-[10px] md:px-[20px] lg:px-[30px]`}>
      <Heading title={title} subtitle={subtitle} />
      {items.length > 4 ? (
        // Render as Carousel when items are more than 4
        <div className="relative py-[10px] flex flex-col gap-8">
          {itemRows.map((rowItems, rowIndex) => {
            const totalItems = rowItems.length;
            const totalPages =
              Math.ceil((totalItems - currentNumVisible) / numScroll) + 1;
            const isFirstPage = currentPage === 0;
            const isLastPage =
              currentPage >= totalPages - 1 || totalItems <= currentNumVisible;

            return (
              <div key={`row-${rowIndex}`} className="relative">
                <Carousel
                  value={rowItems}
                  ref={rowIndex === 0 ? carouselRef : null}
                  numVisible={numVisibleDesktop}
                  numScroll={numScroll}
                  responsiveOptions={responsiveOptions}
                  itemTemplate={propertyTemplate}
                  showIndicators={false}
                  showNavigators={rowItems.length > currentNumVisible}
                  page={currentPage}
                  onPageChange={onPageChange}
                  className="relatedProperties"
                  pt={{
                    root: { className: "relative" },
                    itemsContent: { className: "mx-0" },
                    previousButton: {
                      className: `!absolute !border !border-[#D0D5DD] z-8 top-[150px] left-[-15px] md:left-[-20px] w-[35px] h-[35px] md:w-[40px] md:h-[40px] !bg-[#f9fafd] !rounded-full transition-all shadow-[0px_5px_12px_0px_#1018281A] ${
                        isFirstPage ? "!hidden" : ""
                      }`
                    },
                    nextButton: {
                      className: `!absolute z-8 top-[150px] !border !border-[#D0D5DD] right-[-15px] md:right-[-20px] w-[35px] h-[35px] md:w-[40px] md:h-[40px] !bg-[#f9fafd] !rounded-full transition-all shadow-[0px_5px_12px_0px_#1018281A] ${
                        isLastPage ? "!hidden" : ""
                      }`
                    }
                  }}
                />
              </div>
            );
          })}
        </div>
      ) : (
        // Render as Grid/Flex when items are 4 or fewer
        <div className="flex flex-wrap gap-4">
          {items.map((venue, index) => (
            <div key={index} className="mx-[5px] w-[296.8px]">
              <Cards venue={venue} bookingButton={bookingButton} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
