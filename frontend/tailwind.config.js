/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cyber: '#00F2FF',
        neon: '#FF00E5',
        dark: '#0B0E14',
      }
    },
  },
  plugins: [],
}