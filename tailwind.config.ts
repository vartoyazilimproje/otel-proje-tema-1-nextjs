import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        surface: "#fdf8f8",
        "surface-dim": "#ddd9d9",
        "surface-bright": "#fdf8f8",
        "surface-container-lowest": "#ffffff",
        "surface-container-low": "#f7f3f2",
        "surface-container": "#f1edec",
        "surface-container-high": "#ebe7e7",
        "surface-container-highest": "#e5e2e1",
        "on-surface": "#1c1b1b",
        "on-surface-variant": "#46464a",
        "inverse-surface": "#313030",
        "inverse-on-surface": "#f4f0ef",
        outline: "#77777b",
        "outline-variant": "#c7c6ca",
        "surface-tint": "#5f5e60",
        primary: "#171819",
        "on-primary": "#ffffff",
        "primary-container": "#2c2c2e",
        secondary: "#675d4d",
        "on-secondary": "#ffffff",
        "secondary-container": "#f0e0cc",
        "on-secondary-container": "#6e6353",
        tertiary: "#1a1715",
        background: "#fdf8f8",
        "on-background": "#1c1b1b"
      },
      borderRadius: {
        DEFAULT: "0.25rem",
        sm: "0.125rem",
        md: "0.375rem",
        lg: "0.5rem",
        xl: "0.75rem"
      },
      spacing: {
        "container-max": "1280px",
        "margin-mobile": "16px",
        "margin-desktop": "64px",
        "section-gap": "120px",
        gutter: "24px"
      },
      fontFamily: {
        serif: ["var(--font-noto-serif)", "Georgia", "serif"],
        sans: ["var(--font-inter)", "Arial", "sans-serif"]
      },
      fontSize: {
        "display-lg": ["48px", { lineHeight: "1.1", fontWeight: "600" }],
        h1: ["36px", { lineHeight: "1.2", fontWeight: "500" }],
        h2: ["28px", { lineHeight: "1.3", fontWeight: "500" }],
        h3: ["22px", { lineHeight: "1.4", fontWeight: "500" }],
        "body-lg": ["18px", { lineHeight: "1.6", fontWeight: "400" }],
        "body-md": ["16px", { lineHeight: "1.6", fontWeight: "400" }],
        "body-sm": ["14px", { lineHeight: "1.5", fontWeight: "400" }],
        "label-caps": ["12px", { lineHeight: "1", letterSpacing: "0.1em", fontWeight: "600" }]
      },
      boxShadow: {
        ambient: "0 24px 48px -20px rgba(23, 24, 25, 0.12)"
      }
    }
  },
  plugins: []
};

export default config;
