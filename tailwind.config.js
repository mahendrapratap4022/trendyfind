/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        brand: { DEFAULT: "#D80000", dark: "#A80000" }, // logo red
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
