import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          navy: "#123B55",
          blue: "#176B87",
          green: "#2E8B68",
          mint: "#EAF6F1",
          pale: "#F3F8FA"
        }
      },
      boxShadow: {
        soft: "0 18px 55px rgba(18, 59, 85, .10)"
      }
    }
  },
  plugins: []
};
export default config;
