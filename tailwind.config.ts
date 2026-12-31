import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        navy: {
          50: "#eef2f8",
          100: "#d5ddeb",
          200: "#a9b8d3",
          300: "#7a90b8",
          400: "#4d6898",
          500: "#2d4a7a",
          600: "#1f3760",
          700: "#16294a",
          800: "#0f1d36",
          900: "#0a1428",
          950: "#060d1a",
        },
        gold: {
          50: "#fbf8ef",
          100: "#f5edd4",
          200: "#ebd9a6",
          300: "#dfc174",
          400: "#d4ab4f",
          500: "#c6953a",
          600: "#a9772f",
          700: "#885a29",
          800: "#714927",
          900: "#5f3d24",
        },
      },
      fontFamily: {
        serif: ["var(--font-serif)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
