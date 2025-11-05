import React from "react";
import SidebarItem from "../sidebar-item";
import { ProfileWithAvatar } from "../common/ProfileWithAvatar";
import { useRouter } from "next/navigation";
import { useAuth } from "@/src/context/AuthContext";

export default function Sidebar({ classname }: { classname?: string }) {
  const router = useRouter();
  const { setIsLoggedIn } = useAuth();
  const sidebarOptions = [
    {
      title: "Bookings",
      subtitle: "Booking history",
      imgSrc: "/globe-black.svg",
      clickAction: () => {
        router.push("/booking-history");
      }
    },
    {
      title: "Preference",
      subtitle: "Wishlist",
      imgSrc: "/Wishlist.svg",
      clickAction: () => {
        router.push("/wishlist");
      }
    },
    {
      title: "Profile",
      subtitle: "Profile Settings",
      imgSrc: "/profile-image.svg",
      TextClassName: "!text-[#FF851B]",
      clickAction: () => {
        router.push("/profile");
      }
    },
    {
      subtitle: "Contact Us",
      imgSrc: "/contact-us.svg",
      clickAction: () => {
        router.push("/contactus");
      }
    },
    {
      subtitle: "Log Out",
      imgSrc: "/logout.svg",
      TextClassName: "!text-[#AA2222]",
      clickAction: () => {
        if (typeof window !== "undefined") {
          localStorage.removeItem("user");
        }
        setIsLoggedIn(false);
        router.push("/");
      }
    }
  ];

  return (
    <div
      className={`${classname} w-1/4 bg-white shadow-sm h-[calc(100vh-100px)] py-[40px] px-[20px]`}
    >
      <div className="flex flex-col items-start">
        <ProfileWithAvatar />
        <div className="w-full border-t border-[#F4EFFA] my-[20px]"></div>
        {sidebarOptions.map((item, index) => (
          <React.Fragment key={index}>
            <SidebarItem {...item} />
            {index !== sidebarOptions.length - 1 && (
              <div className="w-full border-t border-[#F4EFFA] my-[20px]"></div>
            )}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
}
