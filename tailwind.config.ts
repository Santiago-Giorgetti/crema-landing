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
        crema: {
          teal: "#1a3d38",
          tealLight: "#24524c",
          tealDark: "#0f2926",
          pink: "#e91e8c",
          pinkLight: "#ff69b4",
          pinkNeon: "#ff007f",
          cream: "#f5f0e8",
          creamDark: "#e8e0d4",
          gold: "#c9a227",
          goldLight: "#daa520",
          white: "#ffffff",
        },
      },
      fontFamily: {
        display: ["var(--font-crema)", "cursive"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      animation: {
        "glow-pulse": "glow-pulse 2.5s ease-in-out infinite",
        "float": "float 4s ease-in-out infinite",
      },
      keyframes: {
        "glow-pulse": {
          "0%, 100%": { opacity: "1", filter: "brightness(1)" },
          "50%": { opacity: "0.9", filter: "brightness(1.15)" },
        },
        "float": {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-8px)" },
        },
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "noise": "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E\")",
      },
    },
  },
  plugins: [],
};

export default config;
