/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx}",
    "./lib/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#0F172A",
        page: "#F8FAFC",
        primary: "#2563EB",
        primaryDark: "#1D4ED8",
        danger: "#DC2626",
        muted: "#64748B",
        line: "#E2E8F0",
      },
    },
  },
  plugins: [],
};
