/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        hmpe: {
          DEFAULT: '#00C2C7',
          dark: '#009BA0'
        }
      }
    },
  },
  plugins: [],
}
