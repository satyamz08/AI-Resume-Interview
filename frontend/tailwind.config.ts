import type { Config } from "tailwindcss";

export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        paper: {
          DEFAULT: "#F5F6F4",
          soft: "#ECEDE9",
        },
        ink: {
          DEFAULT: "#14171F",
          soft: "#4A4F5C",
          faint: "#8A8F9C",
        },
        line: "#DEE1DC",
        "line-dark": "#2A2E3A",
        brand: {
          DEFAULT: "#2B3A67",
          hover: "#374A82",
          light: "#EEF0F8",
        },
        strength: {
          DEFAULT: "#1E9E6C",
          bg: "#E7F5EE",
        },
        suggestion: {
          DEFAULT: "#D9A441",
          bg: "#FBF2E1",
        },
        weakness: {
          DEFAULT: "#E2574C",
          bg: "#FCEAE8",
        },
        // Dark-mode surfaces
        surface: {
          dark: "#181B24",
          "dark-soft": "#1F2330",
        },
      },
      fontFamily: {
        display: ["Fraunces", "ui-serif", "Georgia", "serif"],
        body: ["IBM Plex Sans", "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ["IBM Plex Mono", "ui-monospace", "monospace"],
      },
      borderRadius: {
        card: "14px",
        chip: "999px",
      },
      boxShadow: {
        card: "0 1px 2px rgba(20, 23, 31, 0.04), 0 8px 24px -8px rgba(20, 23, 31, 0.10)",
        "card-hover": "0 4px 10px rgba(20, 23, 31, 0.06), 0 16px 32px -12px rgba(20, 23, 31, 0.14)",
      },
      keyframes: {
        "scan-line": {
          "0%": { transform: "translateY(-4%)", opacity: "0" },
          "10%": { opacity: "1" },
          "90%": { opacity: "1" },
          "100%": { transform: "translateY(104%)", opacity: "0" },
        },
        "reveal-up": {
          "0%": { opacity: "0", transform: "translateY(8px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "pop-in": {
          "0%": { opacity: "0", transform: "scale(0.92)" },
          "100%": { opacity: "1", transform: "scale(1)" },
        },
      },
      animation: {
        "scan-line": "scan-line 2.8s ease-in-out infinite",
        "reveal-up": "reveal-up 0.6s ease-out forwards",
        "pop-in": "pop-in 0.4s cubic-bezier(0.34, 1.56, 0.64, 1) forwards",
      },
    },
  },
  plugins: [require("@tailwindcss/typography")],
} satisfies Config;
