"use client";
import React from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

interface CalendarInputProps {
  label: string;
  value?: Date | null;
  onChange?: (date: Date | null) => void;
  minDate?: Date;
  maxDate?: Date;
  name?: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  error?: any;
}

export default function CalenderInput({
  label,
  value,
  onChange,
  minDate,
  maxDate,
  name,
  error
}: CalendarInputProps) {
  return (
    <div className="w-full sm:w-[100%]">
      <div className="relative flex items-center text-[#9CA3AF] border border-[#DFE4EA] px-[20px] py-[13px] rounded-[6px] hover:border-[#E49856] focus-within:border-[#E49856] transition-colors">
        <img src="/calendar.svg" alt="calendar" className="w-5 h-5 mr-2" />
        <DatePicker
          selected={value}
          onChange={onChange}
          dateFormat="dd/MM/yyyy"
          placeholderText={label}
          showMonthDropdown
          showYearDropdown
          dropdownMode="select"
          className="bg-transparent w-full outline-none text-gray-700 placeholder-[#9CA3AF]"
          minDate={minDate}
          maxDate={maxDate}
          name={name}
        />
      </div>
      {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
    </div>
  );
}
