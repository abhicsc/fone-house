/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "sans-serif"],
        heading: ["Montserrat", "sans-serif"],
      },
      colors: {
        obsidian: "#0D0D0D",
        charcoal: "#141414",
        carddark: "#1C1C1C",
        gold: {
          light: "#F9E076",
          DEFAULT: "#D4AF37",
          bright: "#F3C623",
          dark: "#9E7B1C",
        },
      },
    },
  },
  plugins: [],
};
