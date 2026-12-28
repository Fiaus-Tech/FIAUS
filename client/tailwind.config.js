/** @type {import('tailwindcss').Config} */
/*
 * FIAUS design tokens.
 * Direction: flat, editorial, high-contrast. Solid colour, hairline
 * borders, one brand hue used sparingly, sector hues only as small
 * accents. No gradients, no glow shadows — `luxury`/`glow` are kept as
 * names (other pages reference them) but redefined to quiet shadows.
 */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Primary brand — indigo, used solid and sparingly.
        brand: {
          50: '#eef2ff',
          100: '#e0e7ff',
          200: '#c7d2fe',
          300: '#a5b4fc',
          400: '#818cf8',
          500: '#6366f1',
          600: '#4f46e5',
          700: '#4338ca',
          800: '#3730a3',
          900: '#312e81',
          950: '#1e1b4b',
        },
        // Publication sector accent.
        gold: {
          300: '#e2c484',
          400: '#d3ae6b',
          500: '#c6a05c',
          600: '#a8843f',
        },
        // Dark surfaces — neutral ink-navy, not saturated purple.
        navy: {
          700: '#232a45',
          750: '#1a2038',
          800: '#141a30',
          850: '#101527',
          900: '#0b0f1f',
          950: '#070a16',
        },
        ink: {
          900: '#101828',
          950: '#0a0f1e',
        },
        paper: '#fbfbfa',
        // Sector accents (small marks only — rules, tags, icon tiles).
        sector: {
          dev: '#4338ca',
          pos: '#047857',
          travel: '#0369a1',
          pub: '#07303a',
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', '"Segoe UI"', 'sans-serif'],
        arabic: ['Cairo', 'system-ui', 'sans-serif'],
        bengali: ['"Hind Siliguri"', 'system-ui', 'sans-serif'],
        'serif-bengali': ['"Noto Serif Bengali"', 'Georgia', 'serif'],
      },
      fontSize: {
        // Editorial type scale (headings stay tight, body stays readable).
        display: ['3.375rem', { lineHeight: '1.08', letterSpacing: '-0.02em', fontWeight: '800' }],
        'display-sm': ['2.5rem', { lineHeight: '1.12', letterSpacing: '-0.018em', fontWeight: '800' }],
        h2: ['2.25rem', { lineHeight: '1.15', letterSpacing: '-0.016em', fontWeight: '800' }],
        h3: ['1.25rem', { lineHeight: '1.35', letterSpacing: '-0.01em', fontWeight: '700' }],
        lead: ['1.125rem', { lineHeight: '1.65', fontWeight: '400' }],
        eyebrow: ['0.6875rem', { lineHeight: '1.4', letterSpacing: '0.22em', fontWeight: '700' }],
      },
      maxWidth: {
        site: '80rem',
      },
      boxShadow: {
        card: '0 1px 2px rgba(16, 24, 40, 0.05)',
        'card-hover': '0 10px 28px -14px rgba(16, 24, 40, 0.22)',
        panel: '0 24px 48px -24px rgba(10, 15, 30, 0.35)',
        header: '0 1px 0 rgba(16, 24, 40, 0.04), 0 10px 30px -22px rgba(16, 24, 40, 0.35)',
        // Legacy names, deliberately quiet now (no glow).
        luxury: '0 10px 28px -16px rgba(16, 24, 40, 0.18)',
        'luxury-dark': '0 10px 28px -14px rgba(0, 0, 0, 0.55)',
        glow: '0 8px 20px -12px rgba(79, 70, 229, 0.45)',
      },
      transitionTimingFunction: {
        standard: 'cubic-bezier(0.2, 0, 0, 1)',
      },
    },
  },
  plugins: [],
}
