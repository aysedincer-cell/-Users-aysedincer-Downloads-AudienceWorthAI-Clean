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
        ink: "#050816",
        mist: "#d7e6ff",
        cyan: "#78f6ff",
        peach: "#ff9b71",
        lime: "#d6ff73",
        panel: "rgba(14, 18, 38, 0.72)",
      },
      fontFamily: {
        display: ["var(--font-space-grotesk)"],
        body: ["var(--font-plus-jakarta)"],
      },
      boxShadow: {
        glow: "0 0 0 1px rgba(255,255,255,0.05), 0 22px 80px rgba(0,0,0,0.45)",
        neon: "0 0 40px rgba(120, 246, 255, 0.18)",
      },
      backgroundImage: {
        "mesh-grid":
          "radial-gradient(circle at 20% 20%, rgba(120,246,255,0.14), transparent 22%), radial-gradient(circle at 80% 0%, rgba(255,155,113,0.16), transparent 26%), linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)",
      },
      backgroundSize: {
        "mesh-grid": "auto, auto, 120px 120px, 120px 120px",
      },
      animation: {
        float: "float 10s ease-in-out infinite",
        pulseSlow: "pulseSlow 6s ease-in-out infinite",
        shine: "shine 3.4s linear infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-14px)" },
        },
        pulseSlow: {
          "0%, 100%": { opacity: "0.45" },
          "50%": { opacity: "0.9" },
        },
        shine: {
          "0%": { backgroundPosition: "200% center" },
          "100%": { backgroundPosition: "-200% center" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
