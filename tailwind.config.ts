import type { Config } from "tailwindcss";

/**
 * EWIWA Design System — Token-Mapping aus dem Handoff (README.md).
 * Farben, Radien, Schatten und Typo 1:1 nach Spezifikation.
 */
const config: Config = {
  content: ["./src/**/*.{ts,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        deep: {
          DEFAULT: "#0B3D3A", // Petrol — Markenanker
          2: "#07221F", // tiefste Fläche (Footer/Overlay)
          soft: "#0F4A46", // Verläufe, Hover dunkel
        },
        ink: "#0E1A18", // Standard-Textfarbe auf hell
        accent: {
          DEFAULT: "#14B8A6", // Aqua — Signatur-Akzent
          600: "#0E9488", // Hover Akzentflächen
          700: "#0F766E", // Akzent-Text auf hell / Links / Stroke
          300: "#5FD7C5", // Akzent auf dunkel
          50: "#EAF7F4", // sanfte Hintergründe / Icon-Boxen
        },
        ontint: "#04201C", // dunkler Text AUF Aqua (nie weiß!)
        g: {
          700: "#3A4541",
          500: "#5E6B68",
          400: "#94A39F",
          300: "#C2CECB",
          200: "#DCE5E2",
          100: "#EEF3F1",
          50: "#F7FAF9",
        },
        success: "#16A34A",
        warning: "#D97706",
        error: "#DC2626",
        info: "#0EA5E9",
      },
      fontFamily: {
        head: ["var(--font-head)", "system-ui", "sans-serif"],
        body: ["var(--font-body)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      borderRadius: {
        sm: "8px",
        md: "11px",
        lg: "17px",
        xl: "22px",
      },
      boxShadow: {
        card: "0 12px 30px rgba(8,30,28,.10)",
        float: "0 16px 40px rgba(8,30,28,.16)",
        nav: "0 6px 24px rgba(8,30,28,.08)",
        form: "0 24px 60px rgba(7,34,31,.32)",
      },
      maxWidth: {
        container: "1180px",
        prose: "64ch",
      },
      letterSpacing: {
        eyebrow: "0.16em",
        tightest: "-0.03em",
        tighter2: "-0.02em",
      },
      transitionTimingFunction: {
        smooth: "cubic-bezier(.22,1,.36,1)",
      },
      keyframes: {
        marquee: {
          from: { transform: "translateX(0)" },
          to: { transform: "translateX(calc(-100% - var(--marquee-gap)))" },
        },
        "border-beam": {
          "100%": { "offset-distance": "100%" },
        },
      },
      animation: {
        marquee: "marquee var(--marquee-duration,30s) linear infinite",
        "border-beam":
          "border-beam calc(var(--beam-duration,6s)) infinite linear",
      },
    },
  },
  plugins: [],
};

export default config;
