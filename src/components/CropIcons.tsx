import React, { useState } from "react";
import type { CropId } from "../data/cropKnowledge";

export function CropBotanicalIcon({
  cropId,
  className = "w-7 h-7",
}: {
  cropId: CropId;
  className?: string;
}) {
  switch (cropId) {
    case "wheat":
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <path
            d="M16 28V6"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <path
            d="M16 10C12 9.5 10 7 10 4.5C13 4.8 15.5 7 16 10Z"
            fill="currentColor"
            fillOpacity="0.22"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path
            d="M16 10C20 9.5 22 7 22 4.5C19 4.8 16.5 7 16 10Z"
            fill="currentColor"
            fillOpacity="0.22"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path
            d="M16 16.5C11.5 16 9.5 13 9.5 10.5C12.8 11 15.4 13.5 16 16.5Z"
            fill="currentColor"
            fillOpacity="0.22"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path
            d="M16 16.5C20.5 16 22.5 13 22.5 10.5C19.2 11 16.6 13.5 16 16.5Z"
            fill="currentColor"
            fillOpacity="0.22"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path
            d="M16 23C11.5 22.5 9.5 19.5 9.5 17C12.8 17.5 15.4 20 16 23Z"
            fill="currentColor"
            fillOpacity="0.22"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path
            d="M16 23C20.5 22.5 22.5 19.5 22.5 17C19.2 17.5 16.6 20 16 23Z"
            fill="currentColor"
            fillOpacity="0.22"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "rice":
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <path
            d="M10 27C10 19 14 11 22 6"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <path
            d="M13 27C13 21 15.5 15 21 12"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <ellipse
            cx="21"
            cy="7"
            rx="2.3"
            ry="1.2"
            transform="rotate(-28 21 7)"
            fill="currentColor"
          />
          <ellipse
            cx="17.5"
            cy="11"
            rx="2.3"
            ry="1.2"
            transform="rotate(-35 17.5 11)"
            fill="currentColor"
          />
          <ellipse
            cx="14.5"
            cy="15.5"
            rx="2.3"
            ry="1.2"
            transform="rotate(-40 14.5 15.5)"
            fill="currentColor"
          />
          <ellipse
            cx="22.5"
            cy="12.5"
            rx="2.2"
            ry="1.1"
            transform="rotate(-20 22.5 12.5)"
            fill="currentColor"
          />
          <ellipse
            cx="19"
            cy="16.5"
            rx="2.2"
            ry="1.1"
            transform="rotate(-28 19 16.5)"
            fill="currentColor"
          />
        </svg>
      );
    case "maize":
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <path
            d="M16 5C19.5 5 21.5 9.5 21 16C20.6 21 18.6 25 16 25C13.4 25 11.4 21 11 16C10.5 9.5 12.5 5 16 5Z"
            fill="currentColor"
            fillOpacity="0.18"
            stroke="currentColor"
            strokeWidth="1.7"
          />
          <path
            d="M16 25C12 24 8 21 6.5 15.5C9.5 16.5 11.5 19.5 12.5 23.5"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M16 25C20 24 24 21 25.5 15.5C22.5 16.5 20.5 19.5 19.5 23.5"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M12.5 11H19.5M12 15.5H20M13 20H19M16 6V24"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeOpacity="0.65"
          />
        </svg>
      );
    case "potato":
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <path
            d="M9 17.5C8.5 12.5 13 9 18.5 9.5C23.5 10 26 13.5 25 18C24 22.5 19 25 14 24.5C10.5 24 9.3 20.8 9 17.5Z"
            fill="currentColor"
            fillOpacity="0.18"
            stroke="currentColor"
            strokeWidth="1.8"
          />
          <circle cx="14.5" cy="14.5" r="1.1" fill="currentColor" />
          <circle cx="20" cy="16" r="1.1" fill="currentColor" />
          <circle cx="16.5" cy="19.5" r="1.1" fill="currentColor" />
          <path
            d="M14 9.5C13.5 7 11.5 6 9 6.5C10 8.5 11.5 9.5 14 9.5Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "tomato":
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <path
            d="M16 10.5C10.8 10.5 7 14 7 18.8C7 23.6 10.8 27 16 27C21.2 27 25 23.6 25 18.8C25 14 21.2 10.5 16 10.5Z"
            fill="currentColor"
            fillOpacity="0.18"
            stroke="currentColor"
            strokeWidth="1.8"
          />
          <path
            d="M16 11V6M16 10.5L12 8M16 10.5L20 8M16 10.5L13.5 13M16 10.5L18.5 13"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
  }
}

export function SafeImage({
  src,
  alt,
  className = "",
  fallbackTitle,
}: {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#ECF5EC] to-[#FEF9E7] text-[#166534] p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <CropBotanicalIcon cropId="wheat" className="w-10 h-10 mb-2 opacity-75" />
        <span className="text-sm font-medium">{fallbackTitle || alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
