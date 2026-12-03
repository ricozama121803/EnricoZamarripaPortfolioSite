/** @type {import('tailwindcss').Config} */
const colors = require("tailwindcss/colors");
module.exports = {
  // hover styles only on devices that can really hover, so tapped tiles on phones don't stay highlighted
  future: { hoverOnlyWhenSupported: true },
  darkMode: "class",   // Aceternity components style themselves with dark: (the <html> has class="dark")
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-sans)", "ui-sans-serif", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic":
          "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
      },
      keyframes: {
        flicker: {
          "0%, 7%, 9%, 11%, 100%": { opacity: "1" },
          "8%, 10%": { opacity: "0.35" },
        },
        "spin-slow": { to: { transform: "rotate(360deg)" } },
        aurora: { from: { backgroundPosition: "50% 50%, 50% 50%" }, to: { backgroundPosition: "350% 50%, 350% 50%" } },
        drift: { from: { transform: "translateX(0)" }, to: { transform: "translateX(-50%)" } },
        "pulse-dot": {
          "0%, 100%": { opacity: "1", transform: "scale(1)" },
          "50%": { opacity: "0.4", transform: "scale(0.7)" },
        },
      },
      animation: {
        flicker: "flicker 6s linear infinite",
        aurora: "aurora 60s linear infinite",
        "spin-slow": "spin-slow 4s linear infinite",
        "spin-slower": "spin-slow 9s linear infinite reverse",
        drift: "drift 40s linear infinite",
        "pulse-dot": "pulse-dot 1.6s ease-in-out infinite",
      },
    },
    colors: {
      ...colors,
      primary: colors.purple,
      secondary: colors.pink,
      // blues sampled from the EZ lightning emblem
      electric: {
        100: "#D6F3FF",
        300: "#54CAEB",
        500: "#1B9AF3",
        700: "#1269D8",
        900: "#174AA1",
      },
      // sunset palette (from the Portfolio Redesign mock)
      cream: "#f4e9d8",
      peach: "#ffce9d",
      sand: "#ffe3ac",
      sun: "#ffca67",
      coral: "#ff633f",
      rose: "#f53e83",
      grape: "#6b27d9",
      lilac: "#d1a4ff",
      orchid: "#f6c5ff",
      dusk: { 950: "#080808", 900: "#100c13", 800: "#151118", 700: "#1d1722", 600: "#332c36", 500: "#4d4551", 400: "#746a7b", 300: "#9b909f", 200: "#bdb5c0" },
      // jet-black surfaces
      ink: {
        950: "#000000",
        900: "#060607",
        800: "#0C0D0F",
        700: "#16181B",
        600: "#25282D",
      },
    },
  },
  plugins: [],
};
