import {
  Schibsted_Grotesk,
  Hanken_Grotesk,
  JetBrains_Mono,
} from "next/font/google";

// Headlines, Zahlen, Eyebrow-Pendants
export const fontHead = Schibsted_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-head",
  display: "swap",
});

// Fließtext, UI-Labels, Buttons
export const fontBody = Hanken_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body",
  display: "swap",
});

// Eyebrows/Labels (uppercase), Kennzahlen-Tags
export const fontMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["500", "600"],
  variable: "--font-mono",
  display: "swap",
});
