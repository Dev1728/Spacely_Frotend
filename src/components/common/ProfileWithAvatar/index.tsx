"use client";
import React from "react";

export function ProfileWithAvatar() {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const user: any =
    typeof window !== "undefined" ? localStorage.getItem("user") : "";
  const userParse = user ? JSON.parse(user) : "";
  return (
    <div className="flex align-center gap-[16px]">
      <div className="flex items-center">
        <div
          className="flex h-8 w-8 items-center justify-center rounded-full"
          style={{ backgroundColor: "black", color: "white" }}
        >
          {userParse?.firstName?.slice(0, 1).toUpperCase()}
        </div>
      </div>
      <div>
        <div className="font-inter-bold text-xl">
          {userParse?.firstName} {userParse?.lastName}
        </div>
        <div className="text-[#686071] text-sm">{userParse.email}</div>
      </div>
    </div>
  );
}
