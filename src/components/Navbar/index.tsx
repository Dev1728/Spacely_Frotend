"use client";
import React, { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import LoginModel from "../LoginModel";
// import { Input } from "../common/input/Input";
import NavItem from "./NavItem";
import Link from "next/link";
import OtpVerificationModal from "../OtpVerificationModal";
import SignUpModel from "../SignUpModel";
import { useAuth } from "@/src/context/AuthContext";
import { setLoginModalOpener } from "@/src/utils/authUtils";

const Navbar: React.FC = () => {
  const pathname = usePathname();
  // const [searchQuery, setSearchQuery] = useState("");
  const {
    isLoginModalOpen,
    setIsLoginModalOpen,
    isOtpModalOpen,
    setIsOtpModalOpen,
    email,
    setEmail,
    orderId,
    setOrderId,
    isSignupModalOpen,
    setIsSignupModalOpen,
    isLoggedIn
  } = useAuth();

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const user: any =
    typeof window !== "undefined" ? localStorage.getItem("user") : "";
  const userParse = user ? JSON.parse(user) : "";

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const isHomePage = pathname === "/";
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      setIsScrolled(scrollPosition > 0);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Register the login modal opener function when the component mounts
  useEffect(() => {
    setLoginModalOpener(setIsLoginModalOpen);
  }, [setIsLoginModalOpen]);

  const shouldShowBackground = !isHomePage || isScrolled;

  return (
    <>
      <div
        className={`sticky z-50 top-0 left-0 w-full flex justify-between items-center p-4 ransition duration-500 ease-in-out ${
          shouldShowBackground ? "bg-black shadow-md" : "bg-transparent"
        }`}
      >
        <div className="ml-6">
          <Link href="/">
            <img
              src="/logo.svg"
              alt="Logo"
              width={91}
              className="cursor-pointer"
            />
          </Link>
        </div>

        <div className="hidden md:flex items-center gap-6 mr-6">
          {/* {!isHomePage && pathname !== "/profile" && (
            <div className="relative">
              <Input
                variant="withoutLabel"
                type="text"
                placeholder="Search..."
                value={searchQuery}
                onChange={handleSearchChange}
                inputClassName={`!pr-[12px] !py-[10px] !rounded-[8px] ${
                  shouldShowBackground
                    ? "bg-white text-black"
                    : "bg-white/20 text-white placeholder-white/70"
                } focus:outline-none focus:ring-2 focus:ring-orange-500`}
                wrapperClassName="m-0"
              />
              <img
                src="/search.svg"
                alt="Search"
                width={24}
                className="absolute right-[12px] top-[11px]"
              />
            </div>
          )} */}

          <NavItem
            showProfile={isLoggedIn}
            shouldShowBackground={shouldShowBackground}
            setIsModelOpen={setIsLoginModalOpen}
            ProfileName={`${userParse?.firstName} ${userParse?.lastName}`}
          />
        </div>
        <button
          className="md:hidden mr-2 p-2 text-white"
          onClick={toggleMobileMenu}
          aria-label="Toggle mobile menu"
        >
          <svg
            className="w-6 h-6"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            {isMobileMenuOpen ? (
              <path d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>
      <div
        className={`fixed inset-0 bg-black z-40 transition-transform duration-300 ease-in-out ${
          isMobileMenuOpen ? "translate-x-0" : "translate-x-full"
        } md:hidden`}
      >
        <div className="flex flex-col items-center justify-start pt-20 h-full">
          {/* {!isHomePage && pathname !== "/profile" && (
            <div className="relative w-[80%] mb-8">
              <Input
                variant="withoutLabel"
                type="text"
                placeholder="Search..."
                value={searchQuery}
                onChange={handleSearchChange}
                inputClassName="!pr-[12px] !py-[10px] !rounded-[8px] bg-white/20 text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-orange-500 w-full"
                wrapperClassName="m-0"
              />
              <img
                src="/search.svg"
                alt="Search"
                width={24}
                className="absolute right-[12px] top-[11px]"
              />
            </div>
          )} */}
          <NavItem
            showProfile={isLoggedIn}
            shouldShowBackground={shouldShowBackground}
            setIsModelOpen={setIsLoginModalOpen}
            ProfileName={`${userParse?.firstName} ${userParse?.lastName}`}
          />
        </div>
      </div>
      {isOtpModalOpen && email && orderId && (
        <OtpVerificationModal
          setIsOtpModalOpen={setIsOtpModalOpen}
          email={email}
          orderId={orderId}
          setPhoneNumber={setEmail}
        />
      )}
      {isLoginModalOpen && (
        <LoginModel
          email={email}
          setEmail={setEmail}
          setIsLoginModalOpen={setIsLoginModalOpen}
          setIsOtpModalOpen={setIsOtpModalOpen}
          setOrderId={setOrderId}
          setIsSignupModalOpen={setIsSignupModalOpen}
        />
      )}
      {isSignupModalOpen && (
        <SignUpModel
          setIsLoginModalOpen={setIsLoginModalOpen}
          setIsOtpModalOpen={setIsOtpModalOpen}
          setEmail={setEmail}
          email={email}
          setOrderId={setOrderId}
          setIsSignupModalOpen={setIsSignupModalOpen}
        />
      )}
    </>
  );
};

export default Navbar;
