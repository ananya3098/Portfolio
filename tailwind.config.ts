import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#0b1021",
        foreground: "#f5f7fb",
        accent: {
          50: "#e9f7ff",
          100: "#cceaff",
          200: "#99d5ff",
          300: "#66c0ff",
          400: "#33aaff",
          500: "#0f8ce6",
          600: "#0c6fb4",
          700: "#095382",
          800: "#053651",
          900: "#021a27",
        },
      },
      boxShadow: {
        glow: "0 10px 40px rgba(15, 140, 230, 0.25)",
      },
      backgroundImage: {
        "grid": "radial-gradient(circle, rgba(255,255,255,0.08) 1px, transparent 1px)",
      },
      backgroundSize: {
        "grid": "24px 24px",
      },
    },
  },
  plugins: [],
};

export default config;

