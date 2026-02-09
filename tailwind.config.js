/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
      },
      colors: {
        brand: {
          light: "#e0f2fe",   // sky-100
          DEFAULT: "#0ea5e9", // sky-500
          dark: "#0369a1",    // sky-700
        },
        surface: "#ffffff",
        background: "#f1f5f9", // slate-100
      },
      boxShadow: {
        card: "0 10px 25px -10px rgba(2,132,199,0.25)",
      },
    },
  },
  plugins: [],
}
