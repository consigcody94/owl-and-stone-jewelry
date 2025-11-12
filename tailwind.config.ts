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
        primary: {
          DEFAULT: "#0a0a0a",
          light: "#1a1a1a",
          lighter: "#2d2d2d",
        },
        accent: {
          gold: "#c9a961",
          'gold-light': "#d4c5a0",
          'gold-dark': "#9d7d3a",
          platinum: "#e5e4e2",
          bronze: "#cd7f32",
        },
        neutral: {
          warm: "#fafaf9",
          'warm-dark': "#f5f5f4",
          gray: "#e7e5e4",
          'gray-dark': "#d6d3d1",
        },
      },
      fontFamily: {
        serif: ["Cormorant Garamond", "serif"],
        display: ["Cinzel", "serif"],
        sans: ["Montserrat", "sans-serif"],
      },
      letterSpacing: {
        'luxury': '0.05em',
        'ultra-wide': '0.15em',
      },
      boxShadow: {
        'luxury': '0 10px 40px rgba(0, 0, 0, 0.08)',
        'luxury-lg': '0 20px 60px rgba(0, 0, 0, 0.12)',
        'luxury-xl': '0 30px 80px rgba(0, 0, 0, 0.15)',
      },
    },
  },
  plugins: [],
};
export default config;
