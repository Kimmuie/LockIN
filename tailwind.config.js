/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: "#121212",
        chrome: "#1c1c1c",
        card: "#1f1f1f",
        inset: "#141414",
        line: "#2a2a2a",
        raised: "#333333",
        accent: { DEFAULT: "#f6e0a0", ink: "#2b2410", dim: "#8c7f55" },
        cream: "#e6dfcc",
        muted: "#8b867a",
        faint: "#5d5a52",
        danger: "#f28fa8",
      },
      fontFamily: {
        display: ['"Outfit Variable"', "system-ui", "sans-serif"],
        sans: ['"Manrope Variable"', "system-ui", "sans-serif"],
      },
      boxShadow: {
        glow: "0 6px 28px -8px rgba(246,224,160,0.35)",
      },
    },
  },
  plugins: [],
};
