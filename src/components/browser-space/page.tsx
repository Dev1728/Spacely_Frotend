import { useRouter } from "next/navigation";
import { useState, useEffect, useRef } from "react";
import React from "react";

const DropdownComponent = () => {
  const [isOpen, setIsOpen] = useState(false);
  const router = useRouter();
  const dropdownRef = useRef<HTMLDivElement | null>(null);

  // Dropdown toggle
  const handleToggle = () => {
    setIsOpen(!isOpen);
  };

  // Navigate to search-result with eventType param
  const handleSelect = (eventName: string) => {
    setIsOpen(false);
    router.push(`/search-result?eventType=${encodeURIComponent(eventName)}`);
  };

  // Close dropdown if clicked outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <div className="relative flex items-center gap-[8px] ml-5">
      <img src="/global.svg" alt="Global" />
      <div className="relative" ref={dropdownRef}>
        <div
          onClick={handleToggle}
          className="appearance-none bg-transparent outline-none text-white text-xl font-inter-medium pr-[10px] cursor-pointer"
        >
          Browser Space
        </div>

        {isOpen && (
          <div
            className="absolute top-full left-0 mt-2 w-[248px] h-auto bg-black text-white rounded-lg shadow-lg text-lg"
            style={{ zIndex: 10 }}
          >
            <div
              className="p-3 cursor-pointer hover:bg-[#595959]"
              onClick={() => handleSelect("Birthday")}
            >
              Birthday
            </div>
            <div
              className="p-3 cursor-pointer hover:bg-[#595959]"
              onClick={() => handleSelect("Wedding")}
            >
              Wedding
            </div>
            <div
              className="p-3 cursor-pointer hover:bg-[#595959]"
              onClick={() => handleSelect("Corporate")}
            >
              Corporate
            </div>
            <div
              className="p-3 cursor-pointer hover:bg-[#595959]"
              onClick={() => handleSelect("Social")}
            >
              Social
            </div>
            <div
              className="p-3 cursor-pointer hover:bg-[#595959]"
              onClick={() => handleSelect("Other")}
            >
              Other
            </div>
          </div>
        )}
      </div>

      <span className="pointer-events-none text-white text-sm absolute right-[-10px] top-[50%] transform -translate-y-[50%]">
        <img src="/down-arrow.svg" alt="Down Arrow" />
      </span>
    </div>
  );
};

export default DropdownComponent;
