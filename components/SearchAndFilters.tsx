"use client";

import { useState } from "react";
import { ViewMode } from "@/types/patient";

interface SearchAndFiltersProps {
  search: string;
  medicalIssue: string;
  ageMin: number;
  ageMax: number;
  viewMode: ViewMode;
  onSearchChange: (search: string) => void;
  onMedicalIssueChange: (issue: string) => void;
  onAgeRangeChange: (min: number, max: number) => void;
  onViewModeChange: (mode: ViewMode) => void;
  medicalIssues: string[];
}

export function SearchAndFilters({
  search,
  medicalIssue,
  ageMin,
  ageMax,
  viewMode,
  onSearchChange,
  onMedicalIssueChange,
  onAgeRangeChange,
  onViewModeChange,
  medicalIssues,
}: SearchAndFiltersProps) {
  const [showFilters, setShowFilters] = useState(false);

  // Get active filters for pills
  const activeFilters = [];
  if (medicalIssue) {
    activeFilters.push({
      label: medicalIssue.charAt(0).toUpperCase() + medicalIssue.slice(1),
      onRemove: () => onMedicalIssueChange(""),
    });
  }
  if (ageMin > 0 || ageMax < 150) {
    activeFilters.push({
      label: `Age: ${ageMin}-${ageMax}`,
      onRemove: () => onAgeRangeChange(0, 150),
    });
  }

  return (
    <div className="bg-white">
      {/* Top Row - View Modes and Active Filters */}
      <div className="flex items-center justify-between px-6 py-3 border-b border-gray-200">
        {/* Left Side - View Toggle */}
        <div className="flex items-center">
          <button
            onClick={() => onViewModeChange("table")}
            className={`px-3 py-1 text-sm font-medium border-b-2 transition-colors ${
              viewMode === "table"
                ? "text-blue-600 border-blue-600"
                : "text-gray-500 border-transparent hover:text-gray-700"
            }`}
          >
            Table View
          </button>
          <button
            onClick={() => onViewModeChange("card")}
            className={`ml-6 px-3 py-1 text-sm font-medium border-b-2 transition-colors ${
              viewMode === "card"
                ? "text-blue-600 border-blue-600"
                : "text-gray-500 border-transparent hover:text-gray-700"
            }`}
          >
            Card View
          </button>
        </div>

        {/* Right Side - Active Filters Indicator */}
        <div className="flex items-center text-sm text-gray-600">
          <svg className="w-4 h-4 mr-1 text-blue-500" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M3 3a1 1 0 011-1h12a1 1 0 011 1v3a1 1 0 01-.293.707L12 11.414V15a1 1 0 01-.293.707l-2 2A1 1 0 018 17v-5.586L3.293 6.707A1 1 0 013 6V3z" clipRule="evenodd" />
          </svg>
          Active Filters: {activeFilters.length}
        </div>
      </div>

      {/* Main Search and Controls Row */}
      <div className="flex items-center justify-between px-6 py-4 bg-gray-50 border-b border-gray-200">
        {/* Left Side - Search */}
        <div className="relative w-80">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <svg
              className="h-4 w-4 text-gray-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
          </div>
          <input
            type="text"
            className="block w-full pl-10 pr-3 py-2 text-sm border border-gray-300 rounded-md bg-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="Search..."
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
          />
          {/* Search dropdown arrow */}
          <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
            <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </div>
        </div>

        {/* Right Side - Sort Controls */}
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium text-gray-700">Sort by:</span>
            <select className="text-sm border border-gray-300 rounded-md px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent">
              <option>option 1</option>
              <option>option 2</option>
              <option>Name</option>
              <option>Age</option>
              <option>Date</option>
            </select>
          </div>

          <div className="flex items-center gap-2">
            <select className="text-sm border border-gray-300 rounded-md px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent">
              <option>option 1</option>
              <option>option 2</option>
              <option>Ascending</option>
              <option>Descending</option>
            </select>
            {/* Sort direction arrow */}
            <button className="p-1 hover:bg-gray-200 rounded">
              <svg className="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Active Filter Pills Row */}
      {activeFilters.length > 0 && (
        <div className="px-6 py-3 bg-white border-b border-gray-200">
          <div className="flex items-center gap-2 flex-wrap">
            {activeFilters.map((filter, index) => (
              <div
                key={index}
                className="inline-flex items-center gap-2 px-3 py-1 bg-gray-100 text-gray-700 text-sm rounded-full border border-gray-200"
              >
                <span className="text-xs font-medium">{filter.label}</span>
                <button
                  onClick={filter.onRemove}
                  className="hover:bg-gray-200 rounded-full p-0.5 transition-colors"
                >
                  <svg
                    className="w-3 h-3"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Filter Toggle Button - Small button in bottom right area */}
      <div className="absolute top-4 right-6">
        <button
          onClick={() => setShowFilters(!showFilters)}
          className="inline-flex items-center gap-1 px-2 py-1 text-xs text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded border border-gray-300 bg-white"
        >
          <svg
            className="w-3 h-3"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 6v6m0 0v6m0-6h6m-6 0H6"
            />
          </svg>
          Filter
        </button>
      </div>

      {/* Expandable Filters Panel */}
      {showFilters && (
        <div className="border-t border-gray-200 p-6 bg-gray-50">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Medical Issue Filter */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Medical Issue
              </label>
              <select
                value={medicalIssue}
                onChange={(e) => onMedicalIssueChange(e.target.value)}
                className="block w-full px-3 py-2 text-sm border border-gray-300 rounded-md bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="">All Issues</option>
                {medicalIssues.map((issue) => (
                  <option key={issue} value={issue}>
                    {issue.charAt(0).toUpperCase() + issue.slice(1)}
                  </option>
                ))}
              </select>
            </div>

            {/* Age Range Filter */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Age Range: {ageMin} - {ageMax}
              </label>
              <div className="flex items-center gap-2">
                <input
                  type="range"
                  min="0"
                  max="150"
                  value={ageMin}
                  onChange={(e) =>
                    onAgeRangeChange(parseInt(e.target.value), ageMax)
                  }
                  className="flex-1"
                />
                <input
                  type="range"
                  min="0"
                  max="150"
                  value={ageMax}
                  onChange={(e) =>
                    onAgeRangeChange(ageMin, parseInt(e.target.value))
                  }
                  className="flex-1"
                />
              </div>
              <div className="flex justify-between text-xs text-gray-500 mt-1">
                <span>Min: {ageMin}</span>
                <span>Max: {ageMax}</span>
              </div>
            </div>

            {/* Clear Filters */}
            <div className="flex items-end">
              <button
                onClick={() => {
                  onMedicalIssueChange("");
                  onAgeRangeChange(0, 150);
                  onSearchChange("");
                  setShowFilters(false);
                }}
                className="w-full px-4 py-2 text-sm border border-gray-300 rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                Clear All Filters
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}