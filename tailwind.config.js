/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#17324d",
        mango: "#ffb703",
        meadow: "#22c55e",
        skyplay: "#38bdf8",
        berry: "#ec4899",
        clay: "#f97316",
        lotus: "#8b5cf6"
      },
      boxShadow: {
        soft: "0 16px 40px rgba(15, 23, 42, 0.12)"
      },
      fontFamily: {
        display: ["Nunito", "ui-rounded", "system-ui", "sans-serif"],
        sans: ["Nunito", "ui-rounded", "system-ui", "sans-serif"]
      }
    },
  },
  plugins: [],
};
