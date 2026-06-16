import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#172026",
        moss: "#386641",
        clay: "#b5654d",
        paper: "#f8f7f3"
      }
    }
  },
  plugins: []
};

export default config;
