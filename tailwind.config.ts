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
        parchment: {
          50: "#FAF4EC",
          100: "#F9EAD9",
          200: "#F6E5D1",
          300: "#F2DEC8",
          400: "#EBD5BC",
          500: "#DFC3A5",
        },
        espresso: {
          950: "#281107",
          900: "#341605",
          850: "#3D1D0E",
          800: "#4D2312",
          700: "#5F3A28",
          600: "#75523E",
        },
        terracotta: {
          DEFAULT: "#A4441A",
          dark: "#8B3713",
        },
        honey: {
          light: "#F0B848",
          DEFAULT: "#E7A836",
          dark: "#D79222",
        },
        ochre: "#C28436",
      },
      fontFamily: {
        cairo: ["var(--font-cairo)", "Cairo", "sans-serif"],
      },
      boxShadow: {
        card: "0 10px 26px rgba(62, 30, 12, 0.085)",
        "card-hover": "0 16px 34px rgba(62, 30, 12, 0.14)",
        gold: "0 8px 18px rgba(214, 147, 32, 0.30)",
      },
    },
  },
  plugins: [],
};

export default config;
