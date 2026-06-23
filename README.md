# EWIWA GmbH — Website

Premium B2B-Landingpage für die **EWIWA GmbH** (Gebäudereinigung, Rhein-Main-Gebiet).
Implementiert aus dem Design-Handoff (`design_handoff_ewiwa_website/README.md`) — pixelgenau nach Token-System, mit voller Animations-Schicht.

## Stack

- **Next.js 15** (App Router) · **React 19** · **TypeScript** (strict)
- **Tailwind CSS** mit dem EWIWA-Token-System (`tailwind.config.ts`)
- **Framer Motion** — UI-Animationen, Reveals, Mobile-Overlay, FAQ, Form-State
- **GSAP + ScrollTrigger** — horizontaler Pin-Scroll („Warum EWIWA")
- **Lenis** — weiches Scrollen, sauber an ScrollTrigger gekoppelt
- **lucide-react** — Icons (Outline, Stroke 1.75)
- **React Hook Form + Zod** — Kontaktformular mit Validierung

## Schnellstart

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
```

> Node ≥ 18.18 (empfohlen 20+).

## Projektstruktur

```
src/
├── app/
│   ├── layout.tsx          # Fonts, Metadata, SmoothScroll, Navbar/Footer
│   ├── page.tsx            # Sektionen + JSON-LD (LocalBusiness, FAQ)
│   ├── globals.css         # Typo-Skala, Base, reduced-motion
│   ├── sitemap.ts · robots.ts
│   └── api/contact/route.ts# Lead-Endpoint (Stub → CRM/Mail anbinden)
├── lib/
│   ├── fonts.ts            # Schibsted/Hanken Grotesk, JetBrains Mono
│   ├── site.ts             # Sämtliche Inhalte/Copy (zentral)
│   └── utils.ts            # cn()
├── hooks/useMediaQuery.ts
└── components/
    ├── providers/SmoothScroll.tsx
    ├── ui/                 # Button, Reveal, AnimatedGroup, NumberTicker,
    │                       # Marquee, BorderBeam, SectionHead
    ├── layout/             # Navbar, Footer, Logo
    └── sections/           # Hero, TrustBar, LogoMarquee, Services,
                            # BeforeAfter, WhyEwiwa, Process, Testimonials,
                            # Contact, Faq
```

## Design-Tokens

Alle Farben, Radien, Schatten und die Typo-Skala stammen 1:1 aus dem Handoff
und liegen in `tailwind.config.ts` + `globals.css`. Kontrast-Regel beachtet:
**Text auf Aqua ist immer dunkel (`ontint`), nie weiß** — Weiß nur auf Petrol.

## Animations-Strategie

| Anforderung | Werkzeug |
|---|---|
| Buttons, Menüs, Modals, Hover, Reveals | Framer Motion |
| Mobile-Vollbild-Menü, FAQ-Akkordeon, Form-State | Framer Motion (`AnimatePresence`) |
| Count-Up-Statistiken | Framer Motion (`animate` + `useInView`) |
| Horizontaler Pin-Scroll („Warum EWIWA") | GSAP `ScrollTrigger` |
| Weiches Scrollgefühl | Lenis (an ScrollTrigger gekoppelt) |
| Endlos-Marquee (Branchen-Band) | CSS-Keyframes (`tailwind.config`) |

`prefers-reduced-motion` wird durchgängig respektiert — GSAP-Pin und Partikel
werden dann deaktiviert, Inhalte bleiben vollständig sichtbar.

## Noch zu erledigen (Produktion)

- **Fotos:** Hero- und Before/After-Flächen sind Marken-Platzhalter
  (Petrol/Aqua-Verläufe). Durch echte, helle Objektfotos via `next/image` ersetzen.
- **Formular:** `api/contact` an Mailversand/CRM anbinden
  (`LEAD_WEBHOOK_URL` oder z. B. Resend/Postmark). Siehe `.env.example`.
- **Rechtstexte:** Impressum/Datenschutz verlinken.
- **Domain/OG:** `site.url` in `lib/site.ts` setzen, `og-default.jpg` ergänzen.

---

© 2026 EWIWA GmbH · Aufgebaut von Gentle Webdesign
