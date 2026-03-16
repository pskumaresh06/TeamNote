/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        canvas: "#f4efe7",
        ink: "#2c241d",
        mist: "#f7f3ee",
      },
      boxShadow: {
        note: "0 14px 40px rgba(83, 63, 47, 0.10)",
      },
      fontFamily: {
        sans: ["Aptos", "Trebuchet MS", "Verdana", "sans-serif"],
      },
    },
  },
  plugins: [],
};
