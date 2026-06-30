/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: { DEFAULT: "#14110F", soft: "#34302C", mute: "#6B6259" },
        paper: { DEFAULT: "#F7F4EF", card: "#FFFFFF", line: "#E7E1D7" },
        clay: {
          50: "#FBF1EC", 100: "#F6E0D4", 200: "#EDBFA8", 300: "#E29B79",
          400: "#D9764B", 500: "#C75B30", 600: "#A8481F", 700: "#83381A",
        },
        moss: { 400: "#5B7553", 500: "#3F5A38", 600: "#2F4429" },
      },
      fontFamily: {
        display: ['\"Fraunces\"', "Georgia", "serif"],
        sans: ['\"Inter\"', "system-ui", "sans-serif"],
      },
      fontSize: { "2xs": ["0.6875rem", { lineHeight: "1rem" }] },
      borderRadius: { xl2: "1.25rem" },
      boxShadow: {
        card: "0 1px 2px rgba(20,17,15,0.04), 0 8px 24px -12px rgba(20,17,15,0.18)",
        lift: "0 12px 40px -12px rgba(20,17,15,0.28)",
      },
      keyframes: {
        "fade-up": { "0%": { opacity: "0", transform: "translateY(8px)" }, "100%": { opacity: "1", transform: "translateY(0)" } },
        "scale-in": { "0%": { opacity: "0", transform: "scale(0.97)" }, "100%": { opacity: "1", transform: "scale(1)" } },
      },
      animation: {
        "fade-up": "fade-up 0.5s cubic-bezier(0.16,1,0.3,1) both",
        "scale-in": "scale-in 0.2s ease-out both",
      },
    },
  },
  plugins: [],
};
