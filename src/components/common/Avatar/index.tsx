import React, { useRef } from "react";
import { OverlayPanel } from "primereact/overlaypanel";
import Sidebar from "../../sidebar";

export default function Avatar({
  profileName
}: {
  profileName: string | null;
}) {
  const op = useRef<OverlayPanel>(null);

  return (
    <>
      <div
        className="text-[#FFFFFF] flex items-center text-[18px] gap-[10px] font-inter-medium cursor-pointer"
        onClick={(event) => op.current?.toggle(event)}
        aria-controls="popup_menu"
        aria-haspopup="true"
      >
        <div className="flex items-center">
          <div
            className="flex h-8 w-8 items-center justify-center rounded-full"
            style={{ backgroundColor: "white", color: "black" }}
          >
            {profileName?.slice(0, 1).toUpperCase()}
          </div>
        </div>
        {/* <span>{profileName}</span> */}
        <img src="/down-arrow.svg" alt="Dropdown Arrow" />
      </div>
      <OverlayPanel ref={op} className="[&::before]:hidden [&::after]:hidden">
        <Sidebar classname="!w-fit !rounded-[12px] !h-fit !px-[24px] !py-[24px]" />
      </OverlayPanel>
    </>
  );
}
