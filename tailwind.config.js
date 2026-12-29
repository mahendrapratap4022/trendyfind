/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        brand: { DEFAULT: "#9E1530", dark: "#7A0F24" }, // ruby, the main theme colour
        error: "#C00000",
        ink: "#1C1416",
        mute: "#6B5F62",
        line: "#E4DEDF",
        mist: "#F1F0F0", // matches the photo backdrop
      },
      fontFamily: {
        display: ["'Bodoni Moda'", "Didot", "serif"],
        body: ["Figtree", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
