import {
  Patient,
  PaginatedResponse,
  PatientSortOptions,
} from "@/types/patient";

interface FetchPatientsParams {
  page?: number;
  limit?: number;
  search?: string;
  medicalIssue?: string;
  sortField?: PatientSortOptions["field"];
  sortDirection?: PatientSortOptions["direction"];
  ageMin?: number;
  ageMax?: number;
}

export async function fetchPatients(
  params: FetchPatientsParams = {}
): Promise<PaginatedResponse<Patient>> {
  const searchParams = new URLSearchParams();

  if (params.page) searchParams.set("page", params.page.toString());
  if (params.limit) searchParams.set("limit", params.limit.toString());
  if (params.search) searchParams.set("search", params.search);
  if (params.medicalIssue)
    searchParams.set("medicalIssue", params.medicalIssue);
  if (params.sortField) searchParams.set("sortField", params.sortField);
  if (params.sortDirection)
    searchParams.set("sortDirection", params.sortDirection);
  if (params.ageMin !== undefined)
    searchParams.set("ageMin", params.ageMin.toString());
  if (params.ageMax !== undefined)
    searchParams.set("ageMax", params.ageMax.toString());

  const url = `/api/patients?${searchParams.toString()}`;

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`Failed to fetch patients: ${response.statusText}`);
  }

  return response.json();
}

// Utility function to get unique medical issues for filter dropdown
export function getUniqueMedicalIssues(patients: Patient[]): string[] {
  if (!patients || !Array.isArray(patients)) {
    return [];
  }
  const issues = patients.map((patient) => patient.medical_issue);
  return Array.from(new Set(issues)).sort();
}

// Utility function to debounce search input
export function debounce<T extends (...args: Parameters<T>) => void>(
  func: T,
  delay: number
): (...args: Parameters<T>) => void {
  let timeoutId: NodeJS.Timeout;

  return (...args: Parameters<T>) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => func(...args), delay);
  };
}

// Utility function to format patient display info
export function formatPatientInfo(patient: Patient) {
  const primaryContact = patient.contact[0];

  return {
    id: patient.patient_id,
    name: patient.patient_name,
    age: patient.age,
    medicalIssue: patient.medical_issue,
    photoUrl: patient.photo_url,
    email: primaryContact?.email || "N/A",
    phone: primaryContact?.number || "N/A",
    address: primaryContact?.address || "N/A",
  };
}
