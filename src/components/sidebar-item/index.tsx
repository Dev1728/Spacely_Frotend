import React from "react";

export default function SidebarItem({
  title,
  subtitle,
  TextClassName,
  imgSrc,
  clickAction
}: {
  title?: string;
  subtitle: string;
  TextClassName?: string;
  imgSrc: string;
  clickAction?: () => void;
}) {
  return (
    <>
      {title && <div className="text-[#797085] mb-[12px]">{title}</div>}
      <div className="flex items-center cursor-pointer gap-[8px]">
        <img src={imgSrc} alt="" />
        <span
          className={`${TextClassName} text-[#38343D] cursor-pointer`}
          onClick={clickAction}
        >
          {subtitle}
        </span>
      </div>
    </>
  );
}
