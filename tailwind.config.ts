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
        ink: "#213033",
        muted: "#617073",
        paper: "#fffdf8",
        mist: "#edf8f5",
        mint: "#69c7b2",
        "mint-dark": "#1f8e7b",
        coral: "#f27863",
        honey: "#f4c76b",
      },
      boxShadow: {
        soft: "0 20px 55px rgba(33, 48, 51, 0.12)",
        button: "0 12px 28px rgba(31, 142, 123, 0.22)",
      },
    },
  },
  plugins: [],
};

export default config;
