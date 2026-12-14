import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: "#102B46",
          50: "#F3F7FA",
          100: "#E4EDF4",
          200: "#C6D8E6",
          300: "#9BB9CF",
          400: "#5E88A9",
          500: "#376587",
          600: "#24506F",
          700: "#1A3F59",
          800: "#153349",
          900: "#102B46",
          950: "#0A1C2E",
        },
        brand: {
          DEFAULT: "#1769AA",
          50: "#EFF7FD",
          100: "#DCEBF8",
          200: "#BBD8F0",
          300: "#8BBEE3",
          400: "#529CD1",
          500: "#2C7FBA",
          600: "#1769AA",
          700: "#135488",
          800: "#12466E",
          900: "#123C5C",
        },
        sky: {
          soft: "#EAF3FA",
          pale: "#F5F9FC",
        },
        ink: {
          DEFAULT: "#172B3A",
          soft: "#3D5566",
          muted: "#64748B",
        },
        line: "#E2E8F0",
        success: "#0F7A5A",
        warning: "#B45309",
        danger: "#B42318",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "ui-sans-serif", "system-ui", "sans-serif"],
        display: [
          "var(--font-display)",
          "var(--font-inter)",
          "ui-sans-serif",
          "system-ui",
          "sans-serif",
        ],
      },
      fontSize: {
        "display-xl": ["clamp(2.5rem, 5.2vw, 4.1rem)", { lineHeight: "1.06", letterSpacing: "-0.03em" }],
        "display-lg": ["clamp(2.1rem, 3.8vw, 3.15rem)", { lineHeight: "1.1", letterSpacing: "-0.025em" }],
        "display-md": ["clamp(1.7rem, 2.6vw, 2.35rem)", { lineHeight: "1.16", letterSpacing: "-0.02em" }],
        "heading-sm": ["1.125rem", { lineHeight: "1.4", letterSpacing: "-0.01em" }],
      },
      boxShadow: {
        card: "0 1px 2px rgba(16, 43, 70, 0.04), 0 8px 24px -12px rgba(16, 43, 70, 0.14)",
        lift: "0 2px 4px rgba(16, 43, 70, 0.05), 0 24px 48px -24px rgba(16, 43, 70, 0.28)",
        header: "0 1px 0 rgba(16, 43, 70, 0.07), 0 8px 24px -20px rgba(16, 43, 70, 0.35)",
      },
      maxWidth: {
        content: "1200px",
        prose: "72ch",
      },
      transitionTimingFunction: {
        smooth: "cubic-bezier(0.22, 0.61, 0.36, 1)",
      },
      keyframes: {
        "fade-up": {
          from: { opacity: "0", transform: "translateY(14px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        "fade-in": {
          from: { opacity: "0" },
          to: { opacity: "1" },
        },
        "slide-in": {
          from: { opacity: "0", transform: "translateX(18px)" },
          to: { opacity: "1", transform: "translateX(0)" },
        },
        marquee: {
          from: { transform: "translateX(0)" },
          to: { transform: "translateX(-50%)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.7s cubic-bezier(0.22, 0.61, 0.36, 1) both",
        "fade-in": "fade-in 0.5s ease-out both",
        "slide-in": "slide-in 0.5s cubic-bezier(0.22, 0.61, 0.36, 1) both",
      },
    },
  },
  plugins: [],
};

export default config;
