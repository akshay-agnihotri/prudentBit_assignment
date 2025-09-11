"use client";

import Image from "next/image";
import { useState, useMemo } from "react";

interface PatientAvatarProps {
  photoUrl: string | null;
  name: string;
  size?: "sm" | "md" | "lg";
}

export function PatientAvatar({
  photoUrl,
  name,
  size = "md",
}: PatientAvatarProps) {
  const [imageError, setImageError] = useState(false);

  const sizeClasses = {
    sm: "w-8 h-8 text-xs",
    md: "w-10 h-10 text-xs",
    lg: "w-12 h-12 text-sm",
  };

  const sizePixels = {
    sm: 32,
    md: 40,
    lg: 48,
  };

  // Validate URL format
  const isValidUrl = useMemo(() => {
    if (!photoUrl) return false;
    try {
      new URL(photoUrl);
      return true;
    } catch {
      return false;
    }
  }, [photoUrl]);

  const initials = name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .substring(0, 2)
    .toUpperCase();

  const shouldShowImage = photoUrl && isValidUrl && !imageError;

  return (
    <div
      className={`relative ${sizeClasses[size]} rounded-full overflow-hidden bg-gray-100 flex-shrink-0`}
    >
      {shouldShowImage ? (
        <Image
          src={photoUrl}
          alt={name}
          width={sizePixels[size]}
          height={sizePixels[size]}
          className="object-cover w-full h-full"
          onError={() => setImageError(true)}
          unoptimized // Add this to handle external URLs more reliably
        />
      ) : (
        <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-blue-500 to-purple-500 text-white font-medium">
          {initials}
        </div>
      )}
    </div>
  );
}
