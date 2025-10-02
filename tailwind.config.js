/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class", // ← agrega esto
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        skin: {
          bg: "#F7F7F7",
          surface: "#FFFFFF",
          border: "#E6E6E6",
          text: "#0B0B0B",
          muted: "#6B7280",
          accent: "#111827",
        },
      },
    },
  },
  plugins: [],
};
