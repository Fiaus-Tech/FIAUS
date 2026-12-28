import React, { useEffect, useRef, useState } from 'react';

// Shared homepage brand + motion primitives.
// LogoCoin: the real FIAUS medallion (blue F coin) — the logo file is a
// white disc on black corners, so a circular crop turns it into a coin
// that sits cleanly on light, dark and photographic surfaces alike.
export function LogoCoin({ className = 'h-12 w-12', imgClassName = '' }) {
  return (
    <span
      className={`relative inline-flex shrink-0 overflow-hidden rounded-full bg-white ring-1 ring-slate-900/10 ${className}`}
      aria-hidden="true"
    >
      <img
        src="/assets/logo.jpeg"
        alt=""
        width="512"
        height="512"
        loading="lazy"
        decoding="async"
        className={`h-full w-full scale-[1.04] object-cover ${imgClassName}`}
      />
      {/* Glass sheen across the coin face */}
      <span className="pointer-events-none absolute inset-0 rounded-full bg-[linear-gradient(135deg,rgba(255,255,255,0.5),transparent_45%)]" />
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
