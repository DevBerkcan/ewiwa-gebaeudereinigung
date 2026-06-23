"use client";

import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type Variants,
} from "framer-motion";
import { ShieldCheck, ArrowRight, Check } from "lucide-react";
import { heroTrust, site } from "@/lib/site";
import { Button } from "@/components/ui/Button";

const EASE = [0.22, 1, 0.36, 1] as const;

const headline = "Saubere Gebäude, ohne dass Sie daran denken müssen.";

const container: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.06, delayChildren: 0.08 } },
};
const word: Variants = {
  hidden: { opacity: 0, y: 24, filter: "blur(8px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.6, ease: EASE },
  },
};
const fade: Variants = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
};

/* Schwebende Staubpartikel — Geste aus dem 3D-Konzept, performant (nur transform/opacity) */
const PARTICLES = Array.from({ length: 14 }).map((_, i) => ({
  id: i,
  left: `${(i * 37) % 100}%`,
  top: `${(i * 53) % 100}%`,
  size: 3 + ((i * 7) % 5),
  delay: (i % 7) * 0.4,
  dur: 5 + (i % 4),
}));

export function Hero() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const yImage = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -40]);
  const yCard = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 26]);

  return (
    <section
      id="top"
      ref={ref}
      className="relative overflow-hidden bg-gradient-to-b from-white to-g-50"
    >
      <div className="container-x grid items-center gap-10 py-16 min-[880px]:grid-cols-[1.05fr_.95fr] min-[880px]:gap-[54px] min-[880px]:py-[88px]">
        {/* Linke Spalte */}
        <motion.div initial="hidden" animate="visible" variants={container}>
          <motion.p variants={fade} className="eyebrow">
            Gebäudereinigung · {site.region}
          </motion.p>

          <h1 className="h1 mt-5 max-w-[15ch]">
            {headline.split(" ").map((w, i) => (
              <span key={i} className="inline-block overflow-hidden align-bottom">
                <motion.span variants={word} className="inline-block">
                  {w}&nbsp;
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p variants={fade} className="lead mt-6 max-w-[46ch]">
            Zuverlässige Unterhalts-, Glas- und Grundreinigung für Büros, Praxen
            und Hausverwaltungen — mit festem Ansprechpartner und nachweisbaren
            Qualitätsstandards.
          </motion.p>

          <motion.div variants={fade} className="mt-8 flex flex-wrap gap-3">
            <Button href="#kontakt" size="lg">
              Angebot anfordern
              <ArrowRight size={18} strokeWidth={2} />
            </Button>
            <Button href="#leistungen" size="lg" variant="secondary">
              Leistungen ansehen
            </Button>
          </motion.div>

          <motion.ul
            variants={fade}
            className="mt-8 flex flex-wrap gap-x-6 gap-y-2"
          >
            {heroTrust.map((t) => (
              <li
                key={t}
                className="flex items-center gap-2 text-[14px] font-medium text-g-700"
              >
                <Check size={16} strokeWidth={2.5} className="text-accent-700" />
                {t}
              </li>
            ))}
          </motion.ul>
        </motion.div>

        {/* Rechte Spalte — Bildfläche (Platzhalter für echtes Objektfoto) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: EASE, delay: 0.15 }}
          className="relative"
        >
          <motion.div
            style={{ y: yImage }}
            className="relative h-[360px] w-full overflow-hidden rounded-xl border border-g-200 min-[880px]:h-[430px]"
          >
            {/* Glas-/Fassaden-Anmutung statt leerem Platzhalter */}
            <div className="absolute inset-0 bg-[linear-gradient(135deg,#0F4A46_0%,#0B3D3A_45%,#14B8A6_140%)]" />
            <div className="absolute inset-0 opacity-[.5] [background:radial-gradient(120%_80%_at_75%_15%,rgba(95,215,197,.5),transparent_55%)]" />
            <div
              className="absolute inset-0 opacity-[.14]"
              style={{
                backgroundImage:
                  "linear-gradient(to right, rgba(255,255,255,.6) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,.6) 1px, transparent 1px)",
                backgroundSize: "46px 64px",
              }}
            />
            {/* Lichtreflex */}
            <div className="absolute -left-1/3 top-0 h-full w-1/3 rotate-12 bg-white/10 blur-2xl" />

            {/* Staubpartikel */}
            {!reduce &&
              PARTICLES.map((p) => (
                <motion.span
                  key={p.id}
                  className="absolute rounded-full bg-white/60"
                  style={{ left: p.left, top: p.top, width: p.size, height: p.size }}
                  animate={{ y: [0, -16, 0], opacity: [0.15, 0.6, 0.15] }}
                  transition={{
                    duration: p.dur,
                    delay: p.delay,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                />
              ))}
          </motion.div>

          {/* Schwebende Trust-Card */}
          <motion.div
            style={{ y: yCard }}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE, delay: 0.5 }}
            className="absolute -bottom-5 left-4 flex items-center gap-3 rounded-lg bg-white p-4 shadow-float min-[880px]:left-6"
          >
            <span className="grid h-11 w-11 place-items-center rounded-md bg-accent-50">
              <ShieldCheck size={22} strokeWidth={1.75} className="text-accent-700" />
            </span>
            <span className="leading-tight">
              <span className="block font-head text-[18px] font-bold text-ink">
                300+ Objekte
              </span>
              <span className="block text-[13px] text-g-500">betreut seit 2014</span>
            </span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
