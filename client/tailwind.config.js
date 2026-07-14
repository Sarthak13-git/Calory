/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      colors: {
        brand: {
          bg: '#030712',       // Gray 950 (Very Dark)
          card: '#0B0F19',     // Slightly lighter than bg
          border: '#1F2937',   // Gray 800
          accent: '#4F46E5',   // Indigo 600
          'accent-light': '#6366F1', // Indigo 500
          'accent-hover': '#4338CA', // Indigo 700
          text: {
            primary: '#F9FAFB',  // High contrast text
            secondary: '#9CA3AF',// Muted text
            muted: '#6B7280'
          }
        }
      },
      animation: {
        'pulse-subtle': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      }
    },
  },
  plugins: [],
};
