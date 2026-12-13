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
        /* Webigraph liquid-glass design tokens */
        ink: {
          DEFAULT: "#070B14", // page background
          2: "#0A1020",
          3: "#0E1526",
        },
        navy: "#0D2440", // primary navy
        surface: "#111827", // dark surface
        violet: "#8B5CF6", // signature purple
        lavender: "#B794F6",
        txt: "#F4F2FF",
        /* Legacy brand blues (kept for original brand marks) */
        brand: {
          sky: "#67ABDA",
          steel: "#4A88BE",
          ocean: "#1F5885",
          slate: "#273856",
          navy: "#032241",
          midnight: "#040E23",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-sora)", "var(--font-inter)", "system-ui", "sans-serif"],
      },
      borderRadius: {
        glass: "28px",
      },
      boxShadow: {
        glass:
          "0 1px 0 0 rgba(255,255,255,0.08) inset, 0 24px 48px -20px rgba(0,0,0,0.65), 0 8px 20px -8px rgba(0,0,0,0.45)",
        "glass-hover":
          "0 1px 0 0 rgba(255,255,255,0.14) inset, 0 36px 70px -24px rgba(0,0,0,0.75), 0 0 60px -12px rgba(139,92,246,0.35)",
        "violet-glow": "0 14px 40px -12px rgba(139,92,246,0.55)",
      },
    },
  },
  plugins: [],
};
export default config;
