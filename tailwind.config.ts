import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: "#fdfbf7",
        fg: "#2d2d2d",
        muted: "#e5e0d8",
        accent: "#ff4d4d",
        border: "#2d2d2d",
        blue: "#2d5da1",
        yellow: "#fff9c4",
      },
      fontFamily: {
        kalam: ["var(--font-kalam)", "cursive"],
        patrick: ["var(--font-patrick)", "cursive"],
      },
      boxShadow: {
        hard: "4px 4px 0px 0px #2d2d2d",
        hardLg: "8px 8px 0px 0px #2d2d2d",
        hardSm: "2px 2px 0px 0px #2d2d2d",
        nav: "0 3px 0 #2d2d2d",
      },
      borderRadius: {
        wobbly: "255px 15px 225px 15px / 15px 225px 15px 255px",
        wobblyMd: "30px 5px 20px 5px / 5px 20px 5px 30px",
        wobblyBtn: "255px 15px 225px 15px / 15px 225px 15px 255px",
      },
      animation: {
        bounce: "bounce 3s ease-in-out infinite",
        "spin-slow": "spin 20s linear infinite",
        wiggle: "wiggle 1s ease-in-out infinite",
        float: "float 3s ease-in-out infinite",
      },
      keyframes: {
        wiggle: {
          "0%, 100%": { transform: "rotate(-1deg)" },
          "50%": { transform: "rotate(1deg)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
