"use client";
import React, { useEffect, useRef, useState } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { useRouter } from "next/navigation";
import { Button } from "../common/Button";

const eventTypes = ["Birthday", "Corporate", "Other", "Social", "Wedding"];
const regions = [
  "Central Delhi",
  "South Delhi",
  "North Delhi",
  "East Delhi",
  "West Delhi"
];

export const SearchForm = () => {
  const router = useRouter();
  const [form, setForm] = useState({
    plan: "",
    location: "",
    selectedDate: null as Date | null,
    startTime: "",
    endTime: ""
  });
  const [showCalendar, setShowCalendar] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const calendarRef = useRef<HTMLDivElement>(null);

  const handleChange = (
    field: keyof typeof form,
    value: string | Date | null
  ) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSearch = () => {
    setIsLoading(true);

    const query = {
      eventType: form.plan,
      location: form.location,
      date: form.selectedDate?.toISOString() || "",
      startTime: form.startTime,
      endTime: form.endTime
    };

    const queryString = new URLSearchParams(
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      Object.entries(query).filter(([_, value]) => value) as [string, string][]
    ).toString();

    setTimeout(() => {
      router.push(
        queryString ? `/search-result?${queryString}` : "/search-result"
      );
      setIsLoading(false);
    }, 1000);
  };



  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      if (
        calendarRef.current &&
        !calendarRef.current.contains(e.target as Node)
      ) {
        setShowCalendar(false);
      }
    };
    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, []);

  return (
    <div className="bg-black/60 p-4 sm:p-6 rounded-xl w-full md:w-[65%] flex flex-wrap lg:flex-nowrap justify-center items-end gap-4 shadow-lg backdrop-blur-sm">
      {/* Plan Selection */}
      <div className="flex flex-col w-full sm:w-1/2 lg:w-1/4">
        <label className="text-sm text-white/90 mb-2 font-medium">
          What are you planning?
        </label>
        <div className="relative group">
          <select
            value={form.plan}
            onChange={(e) => handleChange("plan", e.target.value)}
            className="appearance-none p-3 rounded-lg bg-white/95 text-black border border-gray-600 focus:outline-none h-12 w-full pr-10 transition-all duration-300 focus:ring-2 focus:ring-orange-500 focus:border-transparent hover:bg-white"
          >
            {eventTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
          <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
            <svg
              className="w-5 h-5 text-gray-500 transition-transform duration-300 group-hover:text-gray-700"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M19 9l-7 7-7-7"
              />
            </svg>
          </div>
        </div>
      </div>

      {/* Location Selection */}
      <div className="flex flex-col w-full sm:w-1/2 lg:w-1/4">
        <label className="text-sm text-white/90 mb-2 font-medium">Where?</label>
        <div className="relative group">
          <select
            value={form.location}
            onChange={(e) => handleChange("location", e.target.value)}
            className="appearance-none p-3 rounded-lg bg-white/95 text-black border border-gray-600 focus:outline-none h-12 w-full pr-10 transition-all duration-300 focus:ring-2 focus:ring-orange-500 focus:border-transparent hover:bg-white"
          >
            {regions.map((city) => (
              <option key={city} value={city}>
                {city}
              </option>
            ))}
          </select>
          <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
            <svg
              className="w-5 h-5 text-gray-500 transition-transform duration-300 group-hover:text-gray-700"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M19 9l-7 7-7-7"
              />
            </svg>
          </div>
        </div>
      </div>

      {/* Date Picker */}
      <div className="flex flex-col w-full sm:w-1/2 lg:w-1/4 relative">
        <label className="text-sm text-white/90 mb-2 font-medium">When?</label>
        <div
          onClick={() => setShowCalendar(true)}
          className="p-3 rounded-lg bg-white/95 text-black border border-gray-600 focus:outline-none h-12 flex items-center justify-between cursor-pointer transition-all duration-300 hover:bg-white focus:ring-2 focus:ring-orange-500 focus:border-transparent"
        >
          <span className="text-sm">
            {form.selectedDate
              ? form.selectedDate.toDateString()
              : "Select Date"}
          </span>
          <img
            src="/calendar.svg"
            alt="calendar"
            className="w-6 h-6 ml-2 opacity-80 hover:opacity-100 transition-opacity"
          />
        </div>

        {showCalendar && (
          <div
            ref={calendarRef}
            className="absolute top-full mt-2 flex flex-col md:flex-row bg-black backdrop-blur-sm border border-gray-700 rounded-lg shadow-2xl z-50 w-full md:min-w-[600px] text-white transition-all duration-300 ease-in-out"
          >
            {/* Calendar Section */}
            <div className="w-full md:w-1/2 p-5">
              <div className="flex justify-between items-center mb-4">
                <button 
                  type="button"
                  onClick={() => {
                    const currentDate = form.selectedDate || new Date();
                    const prevMonth = new Date(currentDate);
                    prevMonth.setMonth(currentDate.getMonth() - 1);
                    handleChange("selectedDate", prevMonth);
                  }}
                  className="text-white hover:text-orange-500 transition-colors"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M15 18l-6-6 6-6" />
                  </svg>
                </button>
                <h3 className="text-lg font-semibold uppercase">
                  {form.selectedDate ? form.selectedDate.toLocaleString('default', { month: 'long' }).toUpperCase() : 'FEBRUARY'}
                </h3>
                <button 
                  type="button"
                  onClick={() => {
                    const currentDate = form.selectedDate || new Date();
                    const nextMonth = new Date(currentDate);
                    nextMonth.setMonth(currentDate.getMonth() + 1);
                    handleChange("selectedDate", nextMonth);
                  }}
                  className="text-white hover:text-orange-500 transition-colors"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M9 18l6-6-6-6" />
                  </svg>
                </button>
              </div>
              <DatePicker
                selected={form.selectedDate}
                onChange={(date) => handleChange("selectedDate", date)}
                inline
                calendarClassName="bg-transparent text-white w-full"
                dayClassName={(date) => {
                  const day = date.getDate();
                  const month = date.getMonth();
                  const selected = form.selectedDate;
                  const isSelected = selected && 
                    day === selected.getDate() && 
                    month === selected.getMonth();
                  
                  return isSelected 
                    ? "bg-orange-500 text-white rounded-full" 
                    : "text-white hover:bg-orange-500/20 transition duration-200";
                }}
                renderCustomHeader={() => (
                  <div style={{display: 'none'}}></div>
                )}
                minDate={new Date()}
              />
            </div>

            {/* Divider for Layout */}
            <div className="hidden md:block w-px bg-gray-700 mx-0" />

            {/* Time Picker Section */}
            <div className="flex flex-col w-full md:w-1/2 p-5">
              <h3 className="text-lg font-semibold mb-6">Select Hours</h3>

              <div className="mb-6">
                <label className="text-sm font-medium mb-2 block">Start Time</label>
                <div className="relative">
                  <select 
                    value={form.startTime || "9:00"}
                    onChange={(e) => handleChange("startTime", e.target.value)}
                    className="appearance-none w-full bg-transparent border border-gray-700 rounded-lg p-3 text-white pr-10 focus:outline-none focus:border-orange-500 transition-colors"
                  >
                    {Array.from({ length: 24 }).map((_, i) => {
                      const hour = i % 12 || 12;
                      const ampm = i < 12 ? 'AM' : 'PM';
                      return (
                        <option key={i} value={`${i}:00`} className="text-black">{`${hour}:00 ${ampm}`}</option>
                      );
                    })}
                  </select>
                  <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                    <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                </div>
              </div>

              <div className="mb-6">
                <label className="text-sm font-medium mb-2 block">End Time</label>
                <div className="relative">
                  <select 
                    value={form.endTime || "21:00"}
                    onChange={(e) => handleChange("endTime", e.target.value)}
                    className="appearance-none w-full bg-transparent border border-gray-700 rounded-lg p-3 text-white pr-10 focus:outline-none focus:border-orange-500 transition-colors"
                  >
                    {Array.from({ length: 24 }).map((_, i) => {
                      const hour = i % 12 || 12;
                      const ampm = i < 12 ? 'AM' : 'PM';
                      return (
                        <option key={i} value={`${i}:00`} className="text-black">{`${hour}:00 ${ampm}`}</option>
                      );
                    })}
                  </select>
                  <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                    <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Search Button */}
      <div className="flex items-end w-full md:w-auto">
        <Button
          variant="primary"
          onClick={handleSearch}
          className="bg-orange-600 text-white hover:bg-orange-700 transition-all duration-300 px-8 py-3 rounded-lg font-semibold w-full md:w-auto shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
          disabled={isLoading}
        >
          {isLoading ? (
            <div className="flex items-center justify-center">
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-lg animate-spin mr-2"></div>
              Searching...
            </div>
          ) : (
            "Search"
          )}
        </Button>
      </div>
    </div>
  );
};
