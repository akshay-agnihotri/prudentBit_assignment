"use client";

import { Patient } from "@/types/patient";
import { formatPatientInfo } from "@/lib/api";
import { PatientAvatar } from "./PatientAvatar";

interface PatientCardProps {
  patient: Patient;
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

export function PatientCard({ patient }: PatientCardProps) {
  const patientInfo = formatPatientInfo(patient);
  const issueColor =
    medicalIssueColors[patientInfo.medicalIssue.toLowerCase()] ||
    "bg-gray-100 text-gray-800";

  return (
    <div className="bg-white shadow-sm hover:shadow-md transition-shadow rounded-lg">
      {/* Header with photo and basic info */}
      <div className="flex items-center gap-4 p-4 bg-[#B5D1FE82] rounded-t-lg ">
        <PatientAvatar
          photoUrl={patientInfo.photoUrl}
          name={patientInfo.name}
          size="lg"
        />

        <div className="flex-1 min-w-0">
          <p className="font-manrope font-semibold text-base leading-[100%] tracking-[0] text-[#191D23]">
            {patientInfo.name}
          </p>
          <p className="text-sm text-[#191D23]">{patientInfo.id}</p>
        </div>

        <span className="flex items-center justify-center w-[67px] h-[31px] bg-blue-500 rounded-full px-[11px] py-[6px] text-white font-manrope font-semibold text-xs leading-4">
          Age: {patientInfo.age}
        </span>
      </div>

      {/* Contact Information */}
      <div className="p-4 flex flex-col gap-3 ">
        
        <div
          className={`w-fit inline-flex items-center px-[10px] py-[2px] rounded border text-xs font-medium gap-2 ${issueColor}`}
        >
          {patientInfo.medicalIssue}
        </div>

        <div className="flex items-center gap-2 text-sm">
          <svg
            className="w-4 h-4 text-gray-400 flex-shrink-0"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M3 8l7.89 7.89a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
            />
          </svg>
          <span className="text-gray-600 truncate">{patientInfo.email}</span>
        </div>

        <div className="flex items-center gap-2 text-sm">
          <svg
            className="w-4 h-4 text-gray-400 flex-shrink-0"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
            />
          </svg>
          <span className="text-gray-600">{patientInfo.phone}</span>
        </div>

        <div className="flex items-start gap-2 text-sm">
          <svg
            className="w-4 h-4 text-gray-400 flex-shrink-0 mt-0.5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
            />
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
            />
          </svg>
          <span className="text-gray-600 line-clamp-2">
            {patientInfo.address}
          </span>
        </div>
      </div>
    </div>
  );
}
