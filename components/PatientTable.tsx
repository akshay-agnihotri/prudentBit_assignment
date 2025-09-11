"use client";

import { Patient, PatientSortOptions } from "@/types/patient";
import { formatPatientInfo } from "@/lib/api";
import { PatientAvatar } from "./PatientAvatar";

interface PatientTableProps {
  patients: Patient[];
  sortField: PatientSortOptions["field"];
  sortDirection: PatientSortOptions["direction"];
  onSort: (
    field: PatientSortOptions["field"],
    direction: PatientSortOptions["direction"]
  ) => void;
}

const medicalIssueColors: Record<string, string> = {
  fever: "bg-red-100 text-red-800",
  headache: "bg-orange-100 text-orange-800",
  "sore throat": "bg-green-100 text-green-800",
  "sprained ankle": "bg-blue-100 text-blue-800",
  rash: "bg-pink-100 text-pink-800",
  "ear infection": "bg-purple-100 text-purple-800",
  sinusitis: "bg-indigo-100 text-indigo-800",
  "allergic reaction": "bg-yellow-100 text-yellow-800",
  "stomach ache": "bg-teal-100 text-teal-800",
  "broken arm": "bg-red-100 text-red-800",
};

interface SortHeaderProps {
  field: PatientSortOptions["field"];
  currentField: PatientSortOptions["field"];
  currentDirection: PatientSortOptions["direction"];
  onSort: (
    field: PatientSortOptions["field"],
    direction: PatientSortOptions["direction"]
  ) => void;
  children: React.ReactNode;
}

function SortHeader({
  field,
  currentField,
  currentDirection,
  onSort,
  children,
}: SortHeaderProps) {
  const handleClick = () => {
    if (currentField === field) {
      // Toggle direction if same field
      onSort(field, currentDirection === "asc" ? "desc" : "asc");
    } else {
      // Default to ascending for new field
      onSort(field, "asc");
    }
  };

  const isActive = currentField === field;

  return (
    <th
      className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100 select-none"
      onClick={handleClick}
    >
      <div className="flex items-center gap-2">
        {children}
        <div className="flex flex-col">
          <svg
            className={`w-3 h-3 ${
              isActive && currentDirection === "asc"
                ? "text-blue-600"
                : "text-gray-300"
            }`}
            fill="currentColor"
            viewBox="0 0 20 20"
          >
            <path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" />
          </svg>
          <svg
            className={`w-3 h-3 -mt-1 ${
              isActive && currentDirection === "desc"
                ? "text-blue-600"
                : "text-gray-300"
            } rotate-180`}
            fill="currentColor"
            viewBox="0 0 20 20"
          >
            <path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" />
          </svg>
        </div>
      </div>
    </th>
  );
}

export function PatientTable({
  patients,
  sortField,
  sortDirection,
  onSort,
}: PatientTableProps) {
  if (patients.length === 0) {
    return (
      <div className="bg-white shadow-sm rounded-lg border border-gray-200 p-8 text-center">
        <p className="text-gray-500">No patients found</p>
      </div>
    );
  }

  return (
    <div className="bg-white shadow-sm rounded-lg border border-gray-200 overflow-hidden font-manrope">
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                ID
              </th>
              <SortHeader
                field="patient_name"
                currentField={sortField}
                currentDirection={sortDirection}
                onSort={onSort}
              >
                Name
              </SortHeader>
              <SortHeader
                field="age"
                currentField={sortField}
                currentDirection={sortDirection}
                onSort={onSort}
              >
                Age
              </SortHeader>
              <SortHeader
                field="medical_issue"
                currentField={sortField}
                currentDirection={sortDirection}
                onSort={onSort}
              >
                Medical Issue
              </SortHeader>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Address
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Phone Number
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Email ID
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {patients.map((patient) => {
              const patientInfo = formatPatientInfo(patient);
              const issueColor =
                medicalIssueColors[patientInfo.medicalIssue.toLowerCase()] ||
                "bg-gray-100 text-gray-800";

              return (
                <tr key={patientInfo.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {patientInfo.id}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <PatientAvatar
                        photoUrl={patientInfo.photoUrl}
                        name={patientInfo.name}
                        size="md"
                      />
                      <div className="ml-3">
                        <div className="text-sm font-medium text-gray-900">
                          {patientInfo.name}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {patientInfo.age}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div
                      className={`w-fit inline-flex items-center px-[10px] py-[2px] rounded border text-xs font-medium gap-2 ${issueColor}`}
                    >
                      {patientInfo.medicalIssue}
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-500 max-w-xs truncate">
                    {patientInfo.address}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {patientInfo.phone}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-500 max-w-xs truncate">
                    {patientInfo.email}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
