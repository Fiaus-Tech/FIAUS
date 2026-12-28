import React, { useId } from 'react';

// FIAUS mark: geometric F with an orbit arc — one identity across
// Development, POS, Travel and Publications. Inline SVG so it stays
// crisp and adapts to light/dark without extra requests.
//
// The geometry is unchanged; the tile is finished like a physical
// app icon — deep indigo gradient, top light, hairline rim and a
// soft indigo drop shadow — so the mark carries the brand at the
// larger sizes the navbar and footer now give it, on warm paper
// and on navy alike.
export default function Logo({ className = 'h-11 w-11' }) {
  // Nav + footer (and any future lockup) render together; gradient
  // ids must not collide.
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '');
  const tileId = `fiaus-tile-${uid}`;
  const arcId = `fiaus-arc-${uid}`;

  return (
    <svg
      viewBox="0 0 64 64"
      className={className}
      role="img"
      aria-label="FIAUS"
      focusable="false"
      style={{ filter: 'drop-shadow(0 8px 16px rgba(49, 46, 129, 0.38))' }}
    >
      <defs>
        <linearGradient id={tileId} x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#4f46e5" />
          <stop offset="0.55" stopColor="#312e81" />
          <stop offset="1" stopColor="#1e1b4b" />
        </linearGradient>
        <linearGradient id={arcId} x1="14" y1="42" x2="52" y2="38" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#38bdf8" />
          <stop offset="1" stopColor="#22d3ee" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="14" fill={`url(#${tileId})`} />
      {/* Top light + rim, inset so the stroke is never clipped. */}
      <rect x="0.75" y="0.75" width="62.5" height="62.5" rx="13.5" fill="none" stroke="#ffffff" strokeOpacity="0.22" strokeWidth="1.5" />
      <path d="M22 46V18h22v7H30v5h11v7H30v9z" fill="#fff" />
      <path d="M14 42c10 8 28 8 38-4" fill="none" stroke={`url(#${arcId})`} strokeWidth="3.5" strokeLinecap="round" />
      <circle cx="52" cy="36" r="3" fill="#f59e0b" />
      <circle cx="52" cy="36" r="5.5" fill="none" stroke="#f59e0b" strokeOpacity="0.35" strokeWidth="1.5" />
    </svg>
  );
}
