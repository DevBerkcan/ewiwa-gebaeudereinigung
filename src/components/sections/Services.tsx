"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import {
  Building2,
  Stethoscope,
  Footprints,
  PanelsTopLeft,
  Sparkles,
  CalendarCheck,
  ArrowRight,
  type LucideIcon,
} from "lucide-react";
import { services } from "@/lib/site";
import { SectionHead } from "@/components/ui/SectionHead";

const ICONS: Record<string, LucideIcon> = {
  Building2,
  Stethoscope,
  Footprints,
  PanelsTopLeft,
  Sparkles,
  CalendarCheck,
};

const EASE = [0.22, 1, 0.36, 1] as const;
const grid: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};
const card: Variants = {
  hidden: { opacity: 0, y: 24, filter: "blur(6px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.55, ease: EASE },
  },
};

export function Services() {
  const reduce = useReducedMotion();

  return (
    <section id="leistungen" className="bg-g-50 py-[72px] min-[880px]:py-[90px]">
      <div className="container-x">
        <SectionHead
          eyebrow="Leistungen"
          title="Ein Anbieter für jede Fläche Ihres Gebäudes."
          subline="Von der täglichen Unterhaltsreinigung bis zur Grundreinigung — abgestimmt auf Ihre Branche, Ihre Zeiten und Ihre Standards."
        />

        <motion.div
          className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
          variants={grid}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
        >
          {services.map((s) => {
            const Icon = ICONS[s.icon];
            return (
              <motion.article
                key={s.title}
                variants={card}
                whileHover={reduce ? undefined : { y: -3 }}
                transition={{ duration: 0.2, ease: EASE }}
                className="group rounded-lg border border-g-200 bg-white p-[26px] transition-[border-color,box-shadow] duration-200 ease-smooth hover:border-accent-300 hover:shadow-card"
              >
                <span className="grid h-[46px] w-[46px] place-items-center rounded-md bg-accent-50">
                  <Icon size={24} strokeWidth={1.75} className="text-accent-700" />
                </span>
                <h3 className="h3 mt-5">{s.title}</h3>
                <p className="body-sm mt-2.5">{s.desc}</p>
                <span className="mt-5 inline-flex items-center gap-1.5 text-[14px] font-semibold text-accent-700">
                  Mehr erfahren
                  <ArrowRight
                    size={15}
                    strokeWidth={2.25}
                    className="transition-transform duration-200 ease-smooth group-hover:translate-x-1"
                  />
                </span>
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
