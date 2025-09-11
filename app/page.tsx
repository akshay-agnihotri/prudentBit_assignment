"use client";

import { useState, useEffect } from "react";
import { ViewMode } from "@/types/patient";
import { usePatients } from "@/hooks/usePatients";
import { getUniqueMedicalIssues } from "@/lib/api";
import { SearchAndFilters } from "@/components/SearchAndFilters";
import { PatientCard } from "@/components/PatientCard";
import { PatientTable } from "@/components/PatientTable";
import { Pagination } from "@/components/Pagination";
import { LoadingSpinner, ErrorMessage } from "@/components/UI";
import Header from "@/components/Header";

export default function PatientDirectory() {
  const [viewMode, setViewMode] = useState<ViewMode>("card");
  const [allMedicalIssues, setAllMedicalIssues] = useState<string[]>([]);

  const {
    patients,
    loading,
    error,
    pagination,
    filters,
    sorting,
    setPage,
    setLimit,
    setSearch,
    setMedicalIssue,
    setAgeRange,
    setSorting,
    refreshData,
  } = usePatients();

  // Load unique medical issues for filter dropdown
  useEffect(() => {
    const loadMedicalIssues = async () => {
      try {
        const response = await fetch("/api/patients?limit=1000");
        const data = await response.json();
        const issues = getUniqueMedicalIssues(data.data);
        setAllMedicalIssues(issues);
      } catch (err) {
        console.error("Failed to load medical issues:", err);
      }
    };

    loadMedicalIssues();
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <Header />

      {/* Main Content */}
      <div className="max-w-[1728px] mx-auto px-4 sm:px-6 lg:px-8 py-8 bg-white">
        <div className="space-y-6">
          {/* Search and Filters */}
          <SearchAndFilters
            search={filters.search}
            medicalIssue={filters.medicalIssue}
            ageMin={filters.ageMin}
            ageMax={filters.ageMax}
            viewMode={viewMode}
            onSearchChange={setSearch}
            onMedicalIssueChange={setMedicalIssue}
            onAgeRangeChange={setAgeRange}
            onViewModeChange={setViewMode}
            medicalIssues={allMedicalIssues}
            sortField={sorting.field}
            sortDirection={sorting.direction}
            onSortChange={setSorting}
          />

          {/* Loading State */}
          {loading && (
            <div className="flex justify-center py-12">
              <LoadingSpinner size="lg" />
            </div>
          )}

          {/* Error State */}
          {error && <ErrorMessage message={error} onRetry={refreshData} />}

          {/* Content */}
          {!loading && !error && (
            <>
              {/* Card View */}
              {viewMode === "card" && (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                  {patients.map((patient) => (
                    <PatientCard key={patient.patient_id} patient={patient} />
                  ))}
                </div>
              )}

              {/* Table View */}
              {viewMode === "table" && (
                <PatientTable
                  patients={patients}
                  sortField={sorting.field}
                  sortDirection={sorting.direction}
                  onSort={setSorting}
                />
              )}

              {/* Empty State */}
              {patients.length === 0 && (
                <div className="text-center py-12">
                  <svg
                    className="mx-auto h-12 w-12 text-gray-400"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 9v3m0 0v3m0-3h3m-3 0H9m12 0a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                  <h3 className="mt-2 text-sm font-medium text-gray-900">
                    No patients found
                  </h3>
                  <p className="mt-1 text-sm text-gray-500">
                    Try adjusting your search or filter criteria.
                  </p>
                </div>
              )}

              {/* Pagination */}
              {patients.length > 0 && (
                <Pagination
                  currentPage={pagination.page}
                  totalPages={pagination.totalPages}
                  totalItems={pagination.total}
                  itemsPerPage={pagination.limit}
                  onPageChange={setPage}
                  onItemsPerPageChange={setLimit}
                />
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
