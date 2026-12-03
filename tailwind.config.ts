import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./data/**/*.ts", "./config/**/*.ts"],
  theme: {
    container: { center: true, padding: { DEFAULT: "1.25rem", lg: "2rem" }, screens: { "2xl": "1280px" } },
    extend: {
      colors: {
        navy: {
          50: "#eef1fb",
          100: "#d9def4",
          200: "#b3bce6",
          300: "#8592d1",
          400: "#5a68b8",
          500: "#3c4a9c",
          600: "#2b367c",
          700: "#1f285f",
          800: "#141b45",
          900: "#0c1131",
          950: "#070a1f",
        },
        brand: {
          blue: "#3b82f6",
          indigo: "#6366f1",
          violet: "#8b5cf6",
          cyan: "#22d3ee",
        },
        ink: "#0f172a",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-sora)", "var(--font-inter)", "system-ui", "sans-serif"],
      },
      backgroundImage: {
        "brand-gradient": "linear-gradient(135deg, #3b82f6 0%, #6366f1 50%, #8b5cf6 100%)",
        "brand-gradient-soft": "linear-gradient(135deg, rgba(59,130,246,.12), rgba(139,92,246,.12))",
        "radial-glow": "radial-gradient(ellipse at center, rgba(99,102,241,.35), transparent 60%)",
      },
      boxShadow: {
        soft: "0 10px 30px -12px rgba(15, 23, 42, 0.18)",
        lift: "0 24px 48px -16px rgba(30, 41, 99, 0.28)",
        glow: "0 0 0 1px rgba(139,92,246,.25), 0 20px 60px -20px rgba(99,102,241,.6)",
      },
      borderRadius: { "4xl": "2rem" },
      keyframes: {
        marquee: { from: { transform: "translateX(0)" }, to: { transform: "translateX(-50%)" } },
        float: { "0%,100%": { transform: "translateY(0)" }, "50%": { transform: "translateY(-12px)" } },
        pulseGlow: { "0%,100%": { opacity: "0.55" }, "50%": { opacity: "1" } },
      },
      animation: {
        marquee: "marquee 40s linear infinite",
        float: "float 7s ease-in-out infinite",
        "pulse-glow": "pulseGlow 4s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
