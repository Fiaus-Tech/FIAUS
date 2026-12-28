import React from 'react';

// FIAUS mark: geometric F with an orbit arc — one identity across
// Development, POS, Travel and Publications. Inline SVG so it stays
// crisp and adapts to light/dark without extra requests.
export default function Logo({ className = 'h-10 w-10' }) {
  return (
    <svg viewBox="0 0 64 64" className={className} role="img" aria-label="FIAUS" focusable="false">
      <rect width="64" height="64" rx="14" className="fill-indigo-950 dark:fill-indigo-600" />
      <path d="M22 46V18h22v7H30v5h11v7H30v9z" fill="#fff" />
      <path d="M14 42c10 8 28 8 38-4" fill="none" stroke="#38bdf8" strokeWidth="3.5" strokeLinecap="round" />
      <circle cx="52" cy="36" r="3" fill="#f59e0b" />
    </svg>
  );
}
