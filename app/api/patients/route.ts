import { NextRequest, NextResponse } from "next/server";
import {
  Patient,
  PaginatedResponse,
  PatientSortOptions,
} from "@/types/patient";
import patientsData from "@/data/MOCK_DATA.json";

// Type assertion to ensure the imported data matches our Patient interface
const patients: Patient[] = patientsData as Patient[];

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);

    // Parse query parameters
    const page = parseInt(searchParams.get("page") || "1", 10);
    const limit = parseInt(searchParams.get("limit") || "10", 10);
    const search = searchParams.get("search") || "";
    const medicalIssue = searchParams.get("medicalIssue") || "";
    const sortField = (searchParams.get("sortField") ||
      "patient_name") as PatientSortOptions["field"];
    const sortDirection = (searchParams.get("sortDirection") ||
      "asc") as PatientSortOptions["direction"];
    const ageMin = parseInt(searchParams.get("ageMin") || "0", 10);
    const ageMax = parseInt(searchParams.get("ageMax") || "150", 10);

    // Validate page and limit
    if (page < 1 || limit < 1 || limit > 100) {
      return NextResponse.json(
        { error: "Invalid pagination parameters" },
        { status: 400 }
      );
    }

    let filteredPatients = [...patients];

    // Apply search filter
    if (search) {
      const searchLower = search.toLowerCase();
      filteredPatients = filteredPatients.filter(
        (patient) =>
          patient.patient_name.toLowerCase().includes(searchLower) ||
          patient.medical_issue.toLowerCase().includes(searchLower) ||
          patient.contact.some(
            (contact) =>
              contact.email?.toLowerCase().includes(searchLower) ||
              contact.address?.toLowerCase().includes(searchLower) ||
              contact.number?.includes(search)
          )
      );
    }

    // Apply medical issue filter
    if (medicalIssue) {
      filteredPatients = filteredPatients.filter(
        (patient) =>
          patient.medical_issue.toLowerCase() === medicalIssue.toLowerCase()
      );
    }

    // Apply age range filter
    filteredPatients = filteredPatients.filter(
      (patient) => patient.age >= ageMin && patient.age <= ageMax
    );

    // Apply sorting
    filteredPatients.sort((a, b) => {
      let aValue: string | number, bValue: string | number;

      switch (sortField) {
        case "patient_name":
          aValue = a.patient_name.toLowerCase();
          bValue = b.patient_name.toLowerCase();
          break;
        case "age":
          aValue = a.age;
          bValue = b.age;
          break;
        case "medical_issue":
          aValue = a.medical_issue.toLowerCase();
          bValue = b.medical_issue.toLowerCase();
          break;
        default:
          aValue = a.patient_name.toLowerCase();
          bValue = b.patient_name.toLowerCase();
      }

      if (aValue < bValue) return sortDirection === "asc" ? -1 : 1;
      if (aValue > bValue) return sortDirection === "asc" ? 1 : -1;
      return 0;
    });

    // Calculate pagination
    const total = filteredPatients.length;
    const totalPages = Math.ceil(total / limit);
    const startIndex = (page - 1) * limit;
    const endIndex = startIndex + limit;
    const paginatedData = filteredPatients.slice(startIndex, endIndex);

    const response: PaginatedResponse<Patient> = {
      data: paginatedData,
      total,
      page,
      limit,
      totalPages,
    };

    return NextResponse.json(response);
  } catch (error) {
    console.error("API Error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
