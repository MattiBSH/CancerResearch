import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        canvas: "#faf7f2",
        surface: "#fffdf9",
        "surface-muted": "#f2ece3",
        ink: "#2c2825",
        "ink-muted": "#665e56",
        border: "#e4dbd0",
        brand: {
          50: "#eff6f3",
          100: "#daeae4",
          200: "#b8d6cb",
          300: "#8ebba9",
          400: "#639a86",
          500: "#427d69",
          600: "#316453",
          700: "#275043",
          800: "#1f3f35",
          900: "#18312a",
        },
        warm: {
          50: "#fbf5ef",
          100: "#f5e9de",
          200: "#e8d2be",
          300: "#d7b497",
          600: "#8c5c3e",
          800: "#593b28",
          900: "#3e291c",
        },
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "-apple-system", "Segoe UI", "sans-serif"],
        serif: ["var(--font-serif)", "Georgia", "Times New Roman", "serif"],
      },
      boxShadow: {
        soft: "0 4px 20px -4px rgba(62, 41, 28, 0.06), 0 1px 3px rgba(62, 41, 28, 0.04)",
      },
    },
  },
  plugins: [],
};

export default config;
