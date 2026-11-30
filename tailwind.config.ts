import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/content/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        forest: {
          DEFAULT: "rgb(var(--surface-rgb) / <alpha-value>)",
          dark: "rgb(var(--bg-rgb) / <alpha-value>)",
          mid: "rgb(var(--surface-rgb) / <alpha-value>)",
        },
        moss: "rgb(var(--surface-rgb) / <alpha-value>)",
        parchment: {
          DEFAULT: "rgb(var(--surface-rgb) / <alpha-value>)",
          light: "rgb(var(--bg-rgb) / <alpha-value>)",
        },
        paper: "rgb(var(--surface-rgb) / <alpha-value>)",
        "paper-dark": "rgb(var(--surface-rgb) / <alpha-value>)",
        ink: "rgb(var(--fg-rgb) / <alpha-value>)",
        cream: "rgb(var(--fg-rgb) / <alpha-value>)",
        gold: "rgb(var(--accent-rgb) / <alpha-value>)",
        "gold-dim": "rgb(var(--accent-rgb) / <alpha-value>)",
        brown: "rgb(var(--accent-rgb) / <alpha-value>)",
        sienna: "#a04c3c",
        "ts-purple": {
          DEFAULT: "rgb(var(--accent-rgb) / <alpha-value>)",
          light: "rgb(var(--fg-rgb) / <alpha-value>)",
          dark: "rgb(var(--surface-rgb) / <alpha-value>)",
          dim: "rgb(var(--accent-rgb) / <alpha-value>)",
          faint: "rgb(var(--accent-rgb) / .08)",
        },
        border: "var(--line)",
        background: "var(--bg)",
        foreground: "var(--fg)",
        muted: "var(--surface)",
        "muted-foreground": "var(--muted)",
        card: "var(--surface)",
        "card-foreground": "var(--fg)",
        accent: "var(--accent)",
        "accent-foreground": "var(--bg)",
        destructive: "#a04c3c",
        ring: "var(--accent)",
        input: "var(--line)",
        popover: "var(--bg)",
        "popover-foreground": "var(--fg)",
        primary: "var(--accent)",
        "primary-foreground": "var(--bg)",
        secondary: "var(--surface)",
        "secondary-foreground": "var(--fg)",
      },
      backgroundImage: {
        "grid-purple":
          "linear-gradient(rgba(184, 148, 77, 0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(239, 225, 184, 0.035) 1px, transparent 1px)",
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-ts":
          "linear-gradient(135deg, #b8944d 0%, #4f6f39 52%, #102015 100%)",
        "gradient-ts-text":
          "linear-gradient(135deg, #efe1b8 0%, #b8944d 48%, #4f6f39 100%)",
        "gradient-fade-up":
          "linear-gradient(to top, #102015 0%, transparent 100%)",
      },
      backgroundSize: {
        grid: "50px 50px",
      },
      fontFamily: {
        mono: [
          "var(--font-mono)",
          "JetBrains Mono",
          "Fira Code",
          "Monaco",
          "Consolas",
          "monospace",
        ],
        sans: ["var(--font-inter)", "Inter", "system-ui", "sans-serif"],
        serif: [
          "var(--font-serif)",
          "EB Garamond",
          "Cormorant Garamond",
          "Georgia",
          "serif",
        ],
      },
      animation: {
        "pulse-glow": "pulse-glow 2s ease-in-out infinite",
        propagate: "propagate 1.5s ease-out forwards",
        "wave-flow": "wave-flow 4s ease-in-out infinite",
        "node-float": "node-float 6s ease-in-out infinite",
        "grid-pulse": "grid-pulse 5s ease-in-out infinite",
        "text-glow": "text-glow 2s ease-in-out infinite",
        "border-glow": "border-glow 2s ease-in-out infinite",
        "fade-in-up": "fade-in-up 0.6s ease-out forwards",
        "slide-in-right": "slide-in-right 0.4s ease-out forwards",
        "spin-slow": "spin 8s linear infinite",
        "ping-slow": "ping 3s cubic-bezier(0, 0, 0.2, 1) infinite",
        "bounce-gentle": "bounce-gentle 3s ease-in-out infinite",
      },
      keyframes: {
        "pulse-glow": {
          "0%, 100%": {
            boxShadow:
              "0 0 5px #b8944d, 0 0 10px rgba(184, 148, 77, 0.55), 0 0 20px rgba(79, 111, 57, 0.3)",
          },
          "50%": {
            boxShadow:
              "0 0 15px rgba(184, 148, 77, 0.9), 0 0 30px rgba(79, 111, 57, 0.7), 0 0 60px rgba(184, 148, 77, 0.35)",
          },
        },
        propagate: {
          "0%": { transform: "scale(1)", opacity: "1" },
          "100%": { transform: "scale(3)", opacity: "0" },
        },
        "wave-flow": {
          "0%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
          "100%": { backgroundPosition: "0% 50%" },
        },
        "node-float": {
          "0%, 100%": { transform: "translateY(0px) rotate(0deg)" },
          "33%": { transform: "translateY(-10px) rotate(0.5deg)" },
          "66%": { transform: "translateY(5px) rotate(-0.5deg)" },
        },
        "grid-pulse": {
          "0%, 100%": { opacity: "0.5" },
          "50%": { opacity: "1" },
        },
        "text-glow": {
          "0%, 100%": {
            textShadow: "0 0 10px rgba(184, 148, 77, 0.45)",
          },
          "50%": {
            textShadow:
              "0 0 20px rgba(239, 225, 184, 0.55), 0 0 40px rgba(79, 111, 57, 0.35)",
          },
        },
        "border-glow": {
          "0%, 100%": { borderColor: "rgba(184, 148, 77, 0.3)" },
          "50%": { borderColor: "rgba(184, 148, 77, 0.8)" },
        },
        "fade-in-up": {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "slide-in-right": {
          "0%": { opacity: "0", transform: "translateX(20px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
        "bounce-gentle": {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-6px)" },
        },
      },
      boxShadow: {
        ts: "0 0 10px rgba(184, 148, 77, 0.65), 0 0 20px rgba(79, 111, 57, 0.36)",
        "ts-lg":
          "0 0 20px rgba(184, 148, 77, 0.8), 0 0 40px rgba(79, 111, 57, 0.45), 0 0 80px rgba(184, 148, 77, 0.16)",
        "ts-inner": "inset 0 0 20px rgba(184, 148, 77, 0.18)",
        "ts-card":
          "0 0 0 1px rgba(184, 148, 77, 0.18), 0 4px 20px rgba(3, 10, 6, 0.55)",
        "ts-card-hover":
          "0 0 0 1px rgba(184, 148, 77, 0.4), 0 8px 40px rgba(3, 10, 6, 0.65), 0 0 30px rgba(79, 111, 57, 0.18)",
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
    },
  },
  plugins: [],
};

export default config;
