/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#000000',
          foreground: '#ffffff',
        },
        secondary: '#6366f1', // Indigo-500
        accent: '#f43f5e',    // Rose-500
        surface: '#ffffff',
        muted: '#f8fafc',
      },
      fontFamily: {
        sans: ['Inter', 'SF Pro Display', 'sans-serif'],
      },
      boxShadow: {
        'premium': '0 4px 20px -2px rgba(0, 0, 0, 0.05), 0 2px 15px -1px rgba(0, 0, 0, 0.03)',
      }
    },
  },
  plugins: [],
}