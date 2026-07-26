import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/features/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          forest: "#1a3a1e",
          deep: "#144517",
          primary: "#1b5e20",
          mid: "#2d5a2d",
          accent: "#2e7d32",
          mint: "#a5d6a7",
          soft: "#b2c7b2",
          muted: "#8da68d",
          canvas: "#f3f9f1",
          page: "#f4f7f2",
        },
        ink: {
          DEFAULT: "#1a1c19",
          strong: "#111827",
          gray: "#4b5563",
          muted: "#8d928b",
        },
        line: {
          DEFAULT: "#e0e5df",
          soft: "#e5e7eb",
        },
        status: {
          warn: "#ff9800",
          warnBg: "#fff3e0",
          danger: "#d32f2f",
          dangerBg: "#ffebee",
          yellow: "#fbc02d",
          brown: "#795548",
          teal: "#009688",
        },
      },
      fontFamily: {
        manrope: ["var(--font-manrope)", "sans-serif"],
        geist: ["var(--font-geist-sans)", "sans-serif"],
      },
      boxShadow: {
        login: "0px 20px 40px rgba(0,0,0,0.04)",
        card: "0px 4px 12px rgba(0,0,0,0.04)",
        soft: "0px 4px 6px rgba(0,0,0,0.04)",
      },
      width: {
        sidebar: "240px",
        loginPanel: "640px",
        loginCard: "480px",
      },
      height: {
        header: "72px",
        screen: "1024px",
      },
    },
  },
  plugins: [],
};

export default config;
