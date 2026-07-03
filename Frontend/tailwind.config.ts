import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      spacing: {
        "4.5": "1.125rem",
      },
      colors: {
        ink: {
          DEFAULT: "#0B120E",
          2: "#111B15",
          3: "#182620",
          4: "#22342B",
        },
        parchment: {
          DEFAULT: "#F6F2E7",
          2: "#EFE8D6",
          3: "#E5DCC5",
        },
        chlorophyll: {
          50: "#EEFBF1",
          100: "#D3F4DC",
          200: "#A9E8BB",
          300: "#7FD494",
          400: "#5FBF73",
          500: "#469E5A",
          600: "#347D46",
          700: "#295F36",
          800: "#1E4527",
          900: "#132C19",
        },
        harvest: {
          300: "#F0CF7D",
          400: "#E3B341",
          500: "#C99524",
          600: "#A6791A",
        },
        terracotta: {
          300: "#DE9A6B",
          400: "#C1682F",
          500: "#A6521F",
        },
      },
      fontFamily: {
        display: ["var(--font-fraunces)", "serif"],
        sans: ["var(--font-inter)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      backgroundImage: {
        "contour-lines":
          "repeating-linear-gradient(180deg, transparent, transparent 38px, currentColor 39px)",
        "grain-radial":
          "radial-gradient(circle at 20% 20%, rgba(95,191,115,0.16), transparent 45%), radial-gradient(circle at 85% 10%, rgba(227,179,65,0.12), transparent 40%), radial-gradient(circle at 50% 100%, rgba(95,191,115,0.10), transparent 55%)",
      },
      boxShadow: {
        glass: "0 8px 32px rgba(11, 18, 14, 0.28)",
        "glass-sm": "0 4px 16px rgba(11, 18, 14, 0.18)",
        "glow-green": "0 0 0 1px rgba(95,191,115,0.25), 0 0 40px rgba(95,191,115,0.15)",
      },
      borderRadius: {
        "4xl": "2rem",
      },
      keyframes: {
        "drift": {
          "0%": { backgroundPosition: "0px 0px" },
          "100%": { backgroundPosition: "0px -240px" },
        },
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(12px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "scale-in": {
          "0%": { opacity: "0", transform: "scale(0.94)" },
          "100%": { opacity: "1", transform: "scale(1)" },
        },
        "pulse-ring": {
          "0%": { transform: "scale(0.9)", opacity: "0.6" },
          "100%": { transform: "scale(1.6)", opacity: "0" },
        },
      },
      animation: {
        drift: "drift 14s linear infinite",
        "fade-up": "fade-up 0.6s cubic-bezier(0.16,1,0.3,1) both",
        "scale-in": "scale-in 0.45s cubic-bezier(0.16,1,0.3,1) both",
        "pulse-ring": "pulse-ring 2s cubic-bezier(0.4,0,0.6,1) infinite",
      },
    },
  },
  plugins: [],
};

export default config;
