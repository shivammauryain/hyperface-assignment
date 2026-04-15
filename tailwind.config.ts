import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#0A0A0A",
        surface: "#FAFAF9",
        card: "#FFFFFF",
        muted: "#6B7280",
        accent: "#2563EB",
      },
      fontFamily: {
        sans: ["var(--font-inter)"],
      },
      borderRadius: {
        xl: "0.75rem",
        lg: "0.5rem",
      },
    },
  },
  plugins: [],
};

export default config;
