"use client";

import React from "react";
import { SearchFilters } from "@/src/types/eventSpace";

interface FilterSidebarProps {
  onFilterChange: (filters: Partial<SearchFilters>) => void;
  initialFilters?: Partial<SearchFilters>;
}

const FilterSidebar: React.FC<FilterSidebarProps> = ({
  onFilterChange,
  initialFilters
}) => {
  const regions = [
    "Central Delhi",
    "South Delhi",
    "North Delhi",
    "East Delhi",
    "West Delhi"
  ];

  const eventTypes = ["Birthday", "Wedding", "Corporate", "Social", "Other"];

  // const activityTypes = ["Indoor", "Outdoor", "Both"];

  return (
    <div className="w-[280px] bg-white p-4 rounded-lg shadow-lg">
      <h3 className="text-lg font-semibold mb-4">Filters</h3>

      <div className="mb-6">
        <h4 className="text-sm font-medium mb-2">Region</h4>
        <select
          className="w-full p-2 border border-gray-300 rounded-lg"
          onChange={(e) => onFilterChange({ location: e.target.value })}
          value={initialFilters?.location || ""}
        >
          <option value="">All Regions</option>
          {regions.map((region) => (
            <option key={region} value={region}>
              {region}
            </option>
          ))}
        </select>
      </div>

      <div className="mb-6">
        <h4 className="text-sm font-medium mb-2">Event Type</h4>
        <select
          className="w-full p-2 border border-gray-300 rounded-lg"
          onChange={(e) => onFilterChange({ eventType: e.target.value })}
          value={initialFilters?.eventType || ""}
        >
          <option value="">All Events</option>
          {eventTypes.map((type) => (
            <option key={type} value={type}>
              {type}
            </option>
          ))}
        </select>
      </div>

      {/* <div className="mb-6">
        <h4 className="text-sm font-medium mb-2">Activity Type</h4>
        <select
          className="w-full p-2 border border-gray-300 rounded-lg"
          onChange={(e) => onFilterChange({ activityType: e.target.value })}
          value={initialFilters?.activityType || ""}
        >
          <option value="">All Activities</option>
          {activityTypes.map((type) => (
            <option key={type} value={type}>
              {type}
            </option>
          ))}
        </select>
      </div> */}

      <div className="mb-6">
        <h4 className="text-sm font-medium mb-2">Rating Range</h4>
        <div className="flex gap-2">
          <input
            type="number"
            min="1"
            max="5"
            placeholder="Min"
            className="w-1/2 p-2 border border-gray-300 rounded-lg"
            onChange={(e) =>
              onFilterChange({ ratingStart: Number(e.target.value) })
            }
            value={initialFilters?.ratingStart || ""}
          />
          <input
            type="number"
            min="1"
            max="5"
            placeholder="Max"
            className="w-1/2 p-2 border border-gray-300 rounded-lg"
            onChange={(e) =>
              onFilterChange({ ratingEnd: Number(e.target.value) })
            }
            value={initialFilters?.ratingEnd || ""}
          />
        </div>
      </div>

      <div className="mb-6">
        <h4 className="text-sm font-medium mb-2">Date</h4>
        <input
          type="date"
          className="w-full p-2 border border-gray-300 rounded-lg"
          onChange={(e) => onFilterChange({ onlyDate: e.target.value })}
          value={initialFilters?.onlyDate || ""}
        />
      </div>

      <div className="mb-6">
        <h4 className="text-sm font-medium mb-2">Time Range</h4>
        <div className="flex gap-2">
          <input
            type="time"
            className="w-1/2 p-2 border border-gray-300 rounded-lg"
            onChange={(e) => onFilterChange({ startTime: e.target.value })}
            value={initialFilters?.startTime || ""}
          />
          <input
            type="time"
            className="w-1/2 p-2 border border-gray-300 rounded-lg"
            onChange={(e) => onFilterChange({ endTime: e.target.value })}
            value={initialFilters?.endTime || ""}
          />
        </div>
      </div>
    </div>
  );
};

export default FilterSidebar;
