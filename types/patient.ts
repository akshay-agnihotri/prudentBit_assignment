export interface PatientContact {
  address: string | null;
  number: string | null;
  email: string | null;
}

export interface Patient {
  patient_id: number;
  patient_name: string;
  age: number;
  photo_url: string | null;
  contact: PatientContact[];
  medical_issue: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface PatientFilters {
  search?: string;
  medicalIssue?: string;
  ageRange?: {
    min: number;
    max: number;
  };
}

export interface PatientSortOptions {
  field: "patient_name" | "age" | "medical_issue";
  direction: "asc" | "desc";
}

export type ViewMode = "card" | "table";
