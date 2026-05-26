import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./src/**/*.*"],
  theme: { extend: { colors: { primary: "#a855f7", accent: "#9333ea", dark: { 900: "#0a0a0f", 800: "#12121a", 700: "#1a1a25", 600: "#222230" } } } },
  plugins: [],
};
export default config;
