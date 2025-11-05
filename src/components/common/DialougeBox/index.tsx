import React from "react";
import { X } from "lucide-react";

export default function DialogueBox({
  setIsModelOpen,
  children,
  label,
  className
}: {
  setIsModelOpen: React.Dispatch<React.SetStateAction<boolean>>;
  children: React.ReactNode;
  label: string;
  className?: string;
}) {
  return (
    <div className="fixed inset-0 flex justify-center items-center z-[9999] bg-[#00000046] p-4">
      <div
        className={`${className} bg-white w-full max-w-[90vw] sm:max-w-[500px] px-4 sm:px-8 md:px-[60px] py-6 sm:py-8 md:py-[59px] rounded-lg sm:rounded-[8px] shadow-2xl relative z-50 flex flex-col justify-center items-center overflow-y-auto max-h-[90vh]`}
      >
        <button
          onClick={() => setIsModelOpen(false)}
          className="absolute top-2 sm:top-[10px] right-2 sm:right-[10px] p-2 cursor-pointer hover:bg-gray-100 rounded-full transition-colors"
          aria-label="Close dialog"
        >
          <X className="w-5 h-5 text-gray-600" />
        </button>
        {label && (
          <div className="text-xl sm:text-2xl md:text-3xl font-inter-bold text-center text-[#181818] mb-4 sm:mb-6 md:mb-7">
            {label}
          </div>
        )}
        {children}
      </div>
    </div>
  );
}
