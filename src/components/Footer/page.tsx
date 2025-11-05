"use client";
import React from "react";
import { FaFacebook, FaInstagram, FaYoutube, FaWhatsapp } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-black text-white py-6 md:py-10">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="flex flex-col items-center gap-6 mb-8 md:flex-row md:justify-between md:items-center">
          <div>
            <img
              src="/logo.svg"
              alt="Logo"
              className="w-[100px] md:w-[120px]"
            />
          </div>
          <div className="flex gap-4 md:gap-6">
            <a href="#" className="hover:text-blue-500 transition-colors">
              <FaFacebook className="text-xl md:text-2xl" />
            </a>
            <a href="#" className="hover:text-pink-500 transition-colors">
              <FaInstagram className="text-xl md:text-2xl" />
            </a>
            <a href="#" className="hover:text-red-600 transition-colors">
              <FaYoutube className="text-xl md:text-2xl" />
            </a>
            <a href="#" className="hover:text-green-500 transition-colors">
              <FaWhatsapp className="text-xl md:text-2xl" />
            </a>
          </div>
        </div>
        <div className="flex justify-center">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8 text-sm max-w-5xl w-full">
            <FooterColumn
              title="Company"
              links={[
                { name: "About Us", href: "/aboutus" },
                { name: "Contact Us", href: "/contactus" },
                { name: "Privacy Policy", href: "/privacy-policy" },
                { name: "Terms & Conditions", href: "/terms-conditions" }
              ]}
            />
        {/* Grid: 3 columns across all screen sizes */}
        <div className="grid grid-cols-3 gap-4 sm:gap-8 text-sm sm:text-base">
          {/* Company */}
          <FooterColumn
            title="Company"
            links={[
              { name: "About Us", href: "/aboutus" },
              { name: "Contact Us", href: "/contactus" },
              { name: "Privacy Policy", href: "/private-policy" },
              { name: "Terms & Conditions", href: "/termsandconditions" },
            ]}
          />

          {/* Support */}
          <FooterColumn
            title="Support"
            links={[
              { name: "FAQ", href: "/#faq-section" },
            ]}
          />
            {/* Support */}
            <FooterColumn
              title="Support"
              links={[{ name: "FAQ", href: "/#faq-section" }]}
            />

            {/* Activities */}
            <FooterColumn
              title="Activities"
              links={[
                { name: "Birthday", href: "/search-result?eventType=Birthday" },
                {
                  name: "Corporate",
                  href: "/search-result?eventType=Corporate"
                },
                { name: "Other", href: "/search-result?eventType=Other" },
                { name: "Social", href: "/search-result?eventType=Social" },
                { name: "Wedding", href: "/search-result?eventType=Wedding" }
              ]}
            />
          </div>
        </div>
      </div>

      {/* Copyright Section */}
      <div className="border-t border-gray-800 mt-6 md:mt-8 pt-4 md:pt-6">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="text-center text-gray-400 text-xs md:text-sm space-y-1">
            <p>
              &copy; Team Spacely {new Date().getFullYear()}. All rights
              reserved.
            </p>
            <p>Developed and Maintained By Techavatar</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

const FooterColumn = ({
  title,
  links
}: {
  title: string;
  links: { name: string; href: string }[];
}) => {
  return (
    <div className="text-center md:text-left">
      <h3 className="text-base md:text-lg font-semibold mb-3 md:mb-4">
        {title}
      </h3>
      <ul className="space-y-2 md:space-y-3">
        {links.map((link, i) => (
          <li key={i}>
            <a
              href={link.href}
              className="hover:text-orange-400 transition-colors text-gray-300 text-sm md:text-base"
            >
              {link.name}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Footer;
