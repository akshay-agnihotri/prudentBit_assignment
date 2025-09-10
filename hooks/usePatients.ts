"use client";

import { useState, useEffect, useCallback } from "react";
import { Patient, PatientSortOptions } from "@/types/patient";
import { fetchPatients, debounce } from "@/lib/api";

interface UsePatientsParams {
  initialPage?: number;
  initialLimit?: number;
}

interface UsePatientsReturn {
  patients: Patient[];
  loading: boolean;
  error: string | null;
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
  filters: {
    search: string;
    medicalIssue: string;
    ageMin: number;
    ageMax: number;
  };
  sorting: {
    field: PatientSortOptions["field"];
    direction: PatientSortOptions["direction"];
  };
  setPage: (page: number) => void;
  setLimit: (limit: number) => void;
  setSearch: (search: string) => void;
  setMedicalIssue: (issue: string) => void;
  setAgeRange: (min: number, max: number) => void;
  setSorting: (
    field: PatientSortOptions["field"],
    direction: PatientSortOptions["direction"]
  ) => void;
  refreshData: () => void;
}

export function usePatients({
  initialPage = 1,
  initialLimit = 12,
}: UsePatientsParams = {}): UsePatientsReturn {
  const [patients, setPatients] = useState<Patient[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Pagination state
  const [page, setPageState] = useState(initialPage);
  const [limit, setLimitState] = useState(initialLimit);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(0);

  // Filter state
  const [search, setSearchState] = useState("");
  const [medicalIssue, setMedicalIssueState] = useState("");
  const [ageMin, setAgeMin] = useState(0);
  const [ageMax, setAgeMax] = useState(150);

  // Sorting state
  const [sortField, setSortField] =
    useState<PatientSortOptions["field"]>("patient_name");
  const [sortDirection, setSortDirection] =
    useState<PatientSortOptions["direction"]>("asc");

  const loadPatients = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      const response = await fetchPatients({
        page,
        limit,
        search: search || undefined,
        medicalIssue: medicalIssue || undefined,
        sortField,
        sortDirection,
        ageMin,
        ageMax,
      });

      setPatients(response.data);
      setTotal(response.total);
      setTotalPages(response.totalPages);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load patients");
      setPatients([]);
    } finally {
      setLoading(false);
    }
  }, [
    page,
    limit,
    search,
    medicalIssue,
    sortField,
    sortDirection,
    ageMin,
    ageMax,
  ]);

  // Debounced search function
  const debouncedLoadPatients = useCallback(() => {
    const debouncedFn = debounce(loadPatients, 300);
    debouncedFn();
  }, [loadPatients]);

  // Load data on mount and when dependencies change
  useEffect(() => {
    if (search || medicalIssue) {
      debouncedLoadPatients();
    } else {
      loadPatients();
    }
  }, [search, medicalIssue, debouncedLoadPatients, loadPatients]);

  // Load data immediately for non-search filters
  useEffect(() => {
    loadPatients();
  }, [loadPatients]);

  const setPage = useCallback((newPage: number) => {
    setPageState(newPage);
  }, []);

  const setLimit = useCallback((newLimit: number) => {
    setLimitState(newLimit);
    setPageState(1); // Reset to first page when changing limit
  }, []);

  const setSearch = useCallback((newSearch: string) => {
    setSearchState(newSearch);
    setPageState(1); // Reset to first page when searching
  }, []);

  const setMedicalIssue = useCallback((issue: string) => {
    setMedicalIssueState(issue);
    setPageState(1); // Reset to first page when filtering
  }, []);

  const setAgeRange = useCallback((min: number, max: number) => {
    setAgeMin(min);
    setAgeMax(max);
    setPageState(1); // Reset to first page when filtering
  }, []);

  const setSorting = useCallback(
    (
      field: PatientSortOptions["field"],
      direction: PatientSortOptions["direction"]
    ) => {
      setSortField(field);
      setSortDirection(direction);
    },
    []
  );

  const refreshData = useCallback(() => {
    loadPatients();
  }, [loadPatients]);

  return {
    patients,
    loading,
    error,
    pagination: {
      page,
      limit,
      total,
      totalPages,
    },
    filters: {
      search,
      medicalIssue,
      ageMin,
      ageMax,
    },
    sorting: {
      field: sortField,
      direction: sortDirection,
    },
    setPage,
    setLimit,
    setSearch,
    setMedicalIssue,
    setAgeRange,
    setSorting,
    refreshData,
  };
}
