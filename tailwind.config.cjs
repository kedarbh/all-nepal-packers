/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}"],
  theme: {
    extend: {
      colors: {
        primary: "#0B3C5D",
        "primary-light": "#60A5FA",
        // Same blue and orange, dark enough to read on white or light grey
        "primary-bright": "#2563EB",
        accent: "#F97316",
        "accent-dark": "#C2410C",
        secondary: "#F8FAFC",
        dark: "#0F172A",
        borderGray: "#E2E8F0",
        success: "#15803D",
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        display: ["Poppins", "Inter", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [require("@tailwindcss/typography"), require("@tailwindcss/forms")],
};
