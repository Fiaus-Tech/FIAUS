import React, { useEffect, useRef, useState } from 'react';
import Logo from '../common/Logo';

// Shared homepage brand + motion primitives.
// LogoCoin now renders the CURRENT FIAUS Tech mark (indigo rounded
// square, white F, cyan swoosh, amber dot — same as navbar/footer
// Logo.jsx), replacing the old blue coin medallion everywhere.
export function LogoCoin({ className = 'h-12 w-12' }) {
  return (
    <span className={`relative inline-flex shrink-0 ${className}`} aria-hidden="true">
      <Logo className="h-full w-full" />
    </span>
  );
}

// Giant current-mark watermark for section backgrounds.
export function LogoWatermark({ className = '' }) {
  return (
    <span aria-hidden="true" className={`pointer-events-none absolute ${className}`}>
      <Logo className="h-full w-full" />
    </span>
  );
}

// Reveal: one-shot scroll entrance (rise + de-blur), staggered via delay.
// Transform/opacity/filter only; honours prefers-reduced-motion and
// never leaves content hidden if IntersectionObserver is unavailable.
export function Reveal({ children, delay = 0, className = '', immediate = false }) {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setShown(true);
      return undefined;
    }
    if (immediate) {
      const raf = requestAnimationFrame(() => requestAnimationFrame(() => setShown(true)));
      return () => cancelAnimationFrame(raf);
    }
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setShown(true);
      return undefined;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -6% 0px' },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [immediate]);

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: shown ? 1 : 0,
        transform: shown ? 'none' : 'translateY(28px) scale(0.99)',
        filter: shown ? 'none' : 'blur(6px)',
        transition: `opacity 0.9s cubic-bezier(0.22,1,0.36,1) ${delay}ms, transform 0.9s cubic-bezier(0.22,1,0.36,1) ${delay}ms, filter 0.9s cubic-bezier(0.22,1,0.36,1) ${delay}ms`,
        willChange: shown ? 'auto' : 'opacity, transform, filter',
      }}
    >
      {children}
    </div>
  );
}
