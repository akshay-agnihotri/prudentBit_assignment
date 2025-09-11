"use client";

import { ViewMode, PatientSortOptions } from "@/types/patient";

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
  sortField?: PatientSortOptions["field"];
  sortDirection?: PatientSortOptions["direction"];
  onSortChange?: (
    field: PatientSortOptions["field"],
    direction: PatientSortOptions["direction"]
  ) => void;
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
  sortField = "patient_name",
  sortDirection = "asc",
  onSortChange,
}: SearchAndFiltersProps) {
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
      <div className="flex items-center justify-between px-6 py-3">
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
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <svg
            className="w-4 h-4 text-blue-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4 6h16M7 12h10m-7 6h4"
            />
          </svg>
          <p>Active Filters: {activeFilters.length}</p>
        </div>
      </div>

      {/* Main Search and Controls Row */}
      <div className="flex items-center justify-between gap-4 px-6 py-4">
        {/* Left Side - Search */}
        <div className="relative flex-1">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <svg
              className="h-4 w-4 text-blue-400"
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
            className="block w-full pl-10 pr-3 py-2 text-sm border border-gray-300 rounded-md bg-white placeholder-blue-400 text-black focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="Search..."
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
          />
          {/* Search filter icon */}
          <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
            <svg
              className="w-4 h-4 text-blue-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M7 12h10m-7 6h4"
              />
            </svg>
          </div>
        </div>

        {/* Right Side - Sort Controls */}
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium text-gray-700">Sort by:</span>
          <select
            id="sort-field"
            name="sortField"
            value={sortField}
            onChange={(e) =>
              onSortChange?.(
                e.target.value as PatientSortOptions["field"],
                sortDirection
              )
            }
            className="text-sm border border-gray-300 rounded-md px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-700 min-w-[120px]"
          >
            <option value="patient_name">Name</option>
            <option value="age">Age</option>
            <option value="medical_issue">Medical Issue</option>
          </select>
          <select
            id="sort-direction"
            name="sortDirection"
            value={sortDirection}
            onChange={(e) =>
              onSortChange?.(
                sortField,
                e.target.value as PatientSortOptions["direction"]
              )
            }
            className="text-sm border border-gray-300 rounded-md px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-700 min-w-[120px]"
          >
            <option value="asc">Ascending</option>
            <option value="desc">Descending</option>
          </select>
        </div>
      </div>

      {/* Active Filter Pills Row */}
      {activeFilters.length > 0 && (
        <div className="px-6 py-3 bg-white">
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

      {/* Filter Pills for Quick Access */}
      <div className="px-6 py-3 bg-white">
        <div className="flex items-center gap-2 flex-wrap">
          {/* Medical Issue Filter Pills */}
          {medicalIssues.slice(0, 4).map((issue) => (
            <button
              key={issue}
              onClick={() =>
                onMedicalIssueChange(medicalIssue === issue ? "" : issue)
              }
              className={`inline-flex items-center gap-1 px-3 py-1 text-sm rounded-full border transition-colors ${
                medicalIssue === issue
                  ? "bg-blue-100 text-blue-800 border-blue-300"
                  : "bg-gray-100 text-gray-700 border-gray-300 hover:bg-gray-200"
              }`}
            >
              {issue.charAt(0).toUpperCase() + issue.slice(1)}
              {medicalIssue === issue && (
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
              )}
            </button>
          ))}

          {/* Age Range Filter Pills */}
          {[
            { label: "0-18", min: 0, max: 18 },
            { label: "19-35", min: 19, max: 35 },
            { label: "36-50", min: 36, max: 50 },
            { label: "50+", min: 50, max: 150 },
          ].map((range) => (
            <button
              key={range.label}
              onClick={() => {
                if (ageMin === range.min && ageMax === range.max) {
                  onAgeRangeChange(0, 150);
                } else {
                  onAgeRangeChange(range.min, range.max);
                }
              }}
              className={`inline-flex items-center gap-1 px-3 py-1 text-sm rounded-full border transition-colors ${
                ageMin === range.min && ageMax === range.max
                  ? "bg-blue-100 text-blue-800 border-blue-300"
                  : "bg-gray-100 text-gray-700 border-gray-300 hover:bg-gray-200"
              }`}
            >
              {range.label}
              {ageMin === range.min && ageMax === range.max && (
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
              )}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
