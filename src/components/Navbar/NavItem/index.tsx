import React from "react";
import BrowserSpace from "../../browser-space/page";
import Link from "next/link";
import { Button } from "../../common/Button";
import Avatar from "../../common/Avatar";

interface NavItemProps {
  readonly shouldShowBackground: boolean;
  readonly setIsModelOpen: (isModelOpen: boolean) => void;
  readonly showProfile: boolean | null;
  readonly ProfileName: string | null;
}

export default function NavItem({
  shouldShowBackground,
  setIsModelOpen,
  showProfile,
  ProfileName
}: NavItemProps) {
  return (
    <>
      {showProfile ? (
        <Avatar profileName={ProfileName} />
      ) : (
        <div className="flex sm:flex-row flex-col items-center gap-5 sm:mt-0 mt-10">
          <BrowserSpace />
          <Link
            target="_blank"
            href={"http://13.202.250.7:3000/login?isSignUp=true"}
            className={`${
              shouldShowBackground ? "text-white" : "text-white"
            } hover:text-orange font-inter-medium transition duration-300 text-xl`}
          >
            List your space
          </Link>
          <Link
            href="/blogs"
            className={`${
              shouldShowBackground ? "text-white" : "text-white"
            } hover:text-orange font-inter-medium transition duration-300 text-xl`}
          >
            Blogs
          </Link>
          <Button
            onClick={() => setIsModelOpen(true)}
            variant="secondary"
            className="!bg-[#FFFFFF] !text-[#000000] !rounded-[10px] !hover:bg-[#ffffffcb] !font-inter-semibold"
          >
            Login
          </Button>
        </div>
      )}
    </>
  );
}
