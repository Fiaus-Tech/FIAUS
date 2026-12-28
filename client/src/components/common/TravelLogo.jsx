import React from 'react';

// FIAUS Travel Agency's own logo (from the agency posters): swoosh arc
// sweeping up to a plane, FIAUS wordmark, "Travel Agency" subtitle.
// Inline SVG with currentColor so it works on light and dark heroes.
export default function TravelLogo({ className = 'h-16 w-auto', subtitle = true }) {
  return (
    <svg viewBox="0 0 340 120" className={className} role="img" aria-label="FIAUS Travel Agency" focusable="false">
      <path d="M18 92 C10 52 44 16 96 8 C58 22 34 52 38 92 C30 94 23 94 18 92Z" className="fill-sky-500" />
      <path d="M30 100 C70 112 150 108 205 84 C150 116 66 118 30 100Z" fill="currentColor" opacity="0.85" />
      <g transform="translate(196 2) rotate(18)" className="fill-sky-500">
        <path d="M2 18 L34 10 L26 16 L30 24 L24 24 L20 19 L10 22 L12 28 L8 28 L6 22 L0 24 Z" />
      </g>
      <text x="52" y="66" fontFamily="Inter, Arial, sans-serif" fontSize="52" fontWeight="800" letterSpacing="2" fill="currentColor">
        FIAUS
      </text>
      {subtitle && (
        <>
          <line x1="56" y1="84" x2="86" y2="84" stroke="currentColor" strokeWidth="2" />
          <text x="94" y="90" fontFamily="Inter, Arial, sans-serif" fontSize="19" fontWeight="600" fill="currentColor">
            Travel Agency
          </text>
          <line x1="232" y1="84" x2="262" y2="84" stroke="currentColor" strokeWidth="2" />
        </>
      )}
    </svg>
  );
}
