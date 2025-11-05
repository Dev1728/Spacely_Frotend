import React from "react";

export default function Heading({
  title,
  subtitle
}: {
  title?: string;
  subtitle?: string;
}) {
  return (
    <div>
      {(title || subtitle) && (
        <div className="text-center mb-[20px] md:mb-[30px]">
          {subtitle && (
            <div className="text-[#5E6282] text-[14px] md:text-[16px] lg:text-[18px] font-inter-semibold">
              {subtitle}
            </div>
          )}
          {title && (
            <div className="text-[#14183E] text-[32px] md:text-[40px] lg:text-[50px] font-inter-bold">
              {title}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
