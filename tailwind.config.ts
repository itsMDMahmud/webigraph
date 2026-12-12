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
        brand: {
          sky: "#67ABDA",
          steel: "#4A88BE",
          ocean: "#1F5885",
          slate: "#273856",
          navy: "#032241",
          midnight: "#040E23",
        },
        neutral: {
          white: "#FFFFFF",
          off: "#F8FAFC",
          light: "#F1F5F9",
          border: "#E2E8F0",
          muted: "#64748B",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-sora)", "var(--font-inter)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        subtle: "0 1px 2px rgba(4, 14, 35, 0.04)",
        editorial: "0 12px 32px -16px rgba(4, 14, 35, 0.14)",
        modal: "0 32px 64px -20px rgba(4, 14, 35, 0.32)",
      },
    },
  },
  plugins: [],
};
export default config;
