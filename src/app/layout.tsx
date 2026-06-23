import type { Metadata } from "next";
import "./globals.css";
import { fontHead, fontBody, fontMono } from "@/lib/fonts";
import { site } from "@/lib/site";
import SmoothScroll from "@/components/providers/SmoothScroll";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "EWIWA GmbH — Gebäudereinigung im Rhein-Main-Gebiet",
    template: "%s | EWIWA GmbH",
  },
  description:
    "Premium-Gebäudereinigung für Büros, Praxen und Hausverwaltungen im Rhein-Main-Gebiet. Fester Ansprechpartner, DIN 77400, voll versichert. Angebot in 24 h.",
  keywords: [
    "Gebäudereinigung",
    "Büroreinigung",
    "Praxisreinigung",
    "Unterhaltsreinigung",
    "Grundreinigung",
    "Fensterreinigung",
    "Rhein-Main-Gebiet",
    "Mainz",
    "Wiesbaden",
    "Frankfurt",
  ],
  authors: [{ name: site.name }],
  openGraph: {
    type: "website",
    locale: "de_DE",
    siteName: site.name,
    title: "EWIWA GmbH — Gebäudereinigung mit System",
    description:
      "Zuverlässige Unterhalts-, Glas- und Grundreinigung für Büros, Praxen und Hausverwaltungen — mit festem Ansprechpartner und nachweisbaren Qualitätsstandards.",
    url: site.url,
  },
  twitter: {
    card: "summary_large_image",
    title: "EWIWA GmbH — Gebäudereinigung im Rhein-Main-Gebiet",
    description:
      "Premium-Gebäudereinigung für Büros, Praxen und Hausverwaltungen. Angebot in 24 h.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  alternates: { canonical: site.url },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="de"
      className={`${fontHead.variable} ${fontBody.variable} ${fontMono.variable}`}
    >
      <body>
        <SmoothScroll>
          <Navbar />
          <main>{children}</main>
          <Footer />
        </SmoothScroll>
      </body>
    </html>
  );
}
