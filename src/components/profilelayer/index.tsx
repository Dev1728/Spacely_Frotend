import React, { useState } from "react";
import Sidebar from "../sidebar";
import { Menu, X } from "lucide-react";

export default function ProfileLayer({
  children,
  title
}: {
  children: React.ReactNode;
  title: string;
}) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className="bg-[#F2F5FC] min-h-[calc(100vh-100px)] relative">
      {/* Mobile Menu Button */}
      <button
        onClick={() => setIsSidebarOpen(!isSidebarOpen)}
        className="lg:hidden fixed top-[110px] right-4 z-50 p-2 rounded-lg bg-white shadow-md"
      >
        {isSidebarOpen ? (
          <X className="w-6 h-6 text-gray-600" />
        ) : (
          <Menu className="w-6 h-6 text-gray-600" />
        )}
      </button>

      {/* Mobile Sidebar Overlay */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-10 lg:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      <div className="flex flex-col lg:flex-row">
        {/* Sidebar */}
        <div
          className={`fixed lg:relative lg:block transform lg:transform-none transition-transform duration-300 ease-in-out z-40 h-full ${
            isSidebarOpen ? "translate-x-0 w-full" : "-translate-x-full"
          } lg:translate-x-0`}
        >
          <Sidebar classname="!w-full !px-[24px]" />
        </div>

        {/* Main Content */}
        <div className="w-full lg:w-3/4 mt-[20px] lg:mt-[40px] px-[15px] lg:px-[30px] lg:ml-4">
          <div className="text-[20px] sm:text-[24px] lg:text-[28px] font-inter-semibold mb-[15px] lg:mb-[20px] pt-10 lg:pt-0">
            {title}
          </div>
          {children}
        </div>
      </div>
    </div>
  );
}
