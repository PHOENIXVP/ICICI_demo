/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#EC6608", // Your base primary color
          light: "#ec6608b3", // Light variant (for hover)
          dark: "#d45a07", // Optional dark variant
        },
      },
    },
  },
  plugins: [],
};
