import React from "react";

// Sun + Video logo: sun disc with rays and a play triangle in the center.
export default function BrandLogo({ className = "w-5 h-5" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="3.5" />
      <path d="M12 2.5v2M12 19.5v2M4.5 12h2M17.5 12h2M5 5l1.4 1.4M17.6 17.6l1.4 1.4M5 19l1.4-1.4M17.6 6.4l1.4-1.4" />
      <polygon points="10.5,9.8 14.5,12 10.5,14.2" fill="currentColor" stroke="none" />
    </svg>
  );
}
