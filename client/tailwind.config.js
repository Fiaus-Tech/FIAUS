/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#eef7f8',
          100: '#d7ecee',
          200: '#b3d9dd',
          300: '#84bcc3',
          400: '#4f97a3',
          500: '#2e7a88',
          600: '#14616f',
          700: '#0d4f5c',
          800: '#0a414c',
          900: '#07303a',
          950: '#04222a',
        },
        gold: {
          300: '#e2c484',
          400: '#d3ae6b',
          500: '#c6a05c',
          600: '#a8843f',
        },
        navy: {
          800: '#0d2b33',
          850: '#08222a',
          900: '#051a20', // Dominant dark navy
          950: '#02141a',
        }
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'Inter', 'system-ui', 'sans-serif'],
        arabic: ['Cairo', 'Tajawal', 'IBM Plex Sans Arabic', 'sans-serif'],
      },
      boxShadow: {
        'luxury': '0 20px 40px -15px rgba(0, 0, 0, 0.05), 0 0 1px 1px rgba(0, 0, 0, 0.04)',
        'luxury-dark': '0 20px 40px -15px rgba(0, 0, 0, 0.4), 0 0 1px 1px rgba(255, 255, 255, 0.08)',
        'glow': '0 0 35px -5px rgba(198, 160, 92, 0.28)',
      }
    },
  },
  plugins: [],
}

