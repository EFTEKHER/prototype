/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./*.html", "./assets/**/*.js"],
  theme: {
    extend: {
      colors: {
        eps: {
          50:  "#eefaf4",
          100: "#d6f2e5",
          200: "#aee5cd",
          300: "#78d0ac",
          400: "#3fb587",
          500: "#0e7a5f",
          600: "#0b6650",
          700: "#0a5343",
          800: "#0a4438",
          900: "#093930",
        },
        brand: { red: "#e8112d" },
        ink: "#101828",
        muted: "#667085",
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
      boxShadow: {
        soft: "0 1px 2px rgba(16,24,40,.04), 0 1px 3px rgba(16,24,40,.06)",
        card: "0 1px 3px rgba(16,24,40,.05), 0 6px 16px rgba(16,24,40,.06)",
        lift: "0 16px 40px rgba(16,24,40,.14)",
        glow: "0 10px 26px rgba(14,122,95,.22)",
      },
      borderRadius: { xl: "14px", "2xl": "18px", "3xl": "24px" },
      keyframes: {
        slidein: { "0%": { opacity: "0", transform: "translateX(20px)" }, "100%": { opacity: "1", transform: "none" } },
        pop: { "0%": { opacity: "0", transform: "translateY(8px) scale(.98)" }, "100%": { opacity: "1", transform: "none" } },
        fade: { "0%": { opacity: "0" }, "100%": { opacity: "1" } },
      },
      animation: {
        slidein: "slidein .2s ease",
        pop: "pop .22s cubic-bezier(.16,1,.3,1)",
        fade: "fade .18s ease",
      },
    },
  },
  plugins: [],
};
