import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "SFMono-Regular", "monospace"],
        display: ["var(--font-ranchers)", "var(--font-sans)", "sans-serif"],
      },
      colors: {
        volt: "#ccff00",
        dark: "#121212",
        background: "#121212",
        foreground: "#ffffff",
        cyber: {
          lime: "#ccff00",
          limeLight: "#d9ff33",
          limeDark: "#a6d200",
          black: "#0a0b0c",
          dark: "#121212",
          surface: "#18181b",
          border: "#27272a",
          muted: "#a1a1aa",
        },
        brand: {
          50: "#f0f7ff",
          100: "#e0effe",
          200: "#b9ddfd",
          300: "#7cc2fb",
          400: "#36a3f7",
          500: "#0c87eb",
          600: "#006bc9",
          700: "#0155a3",
          800: "#064886",
          900: "#082442",
          950: "#061b31",
        },
      },
      boxShadow: {
        s4: "4px 4px 0px 0px #000000",
        sb: "6px 6px 0px 0px #000000",
        "sb-lg": "8px 8px 0px 0px #000000",
        sv: "6px 6px 0px 0px #ccff00",
        "sv-lg": "8px 8px 0px 0px #ccff00",
        sw: "6px 6px 0px 0px #ffffff",
        "cyber-sm": "2px 2px 0px 0px #ccff00",
        cyber: "4px 4px 0px 0px #ccff00",
        "cyber-lg": "6px 6px 0px 0px #ccff00",
        "cyber-white": "4px 4px 0px 0px #ffffff",
      },
    },
  },
  plugins: [],
};
export default config;
