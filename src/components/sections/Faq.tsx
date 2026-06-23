"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus, Minus } from "lucide-react";
import { faqs } from "@/lib/site";
import { SectionHead } from "@/components/ui/SectionHead";

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="bg-white py-[72px] min-[880px]:py-[90px]">
      <div className="container-x">
        <SectionHead
          center
          eyebrow="Häufige Fragen"
          title="Was Entscheider am häufigsten fragen."
        />

        <div className="mx-auto mt-12 max-w-[760px]">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <div key={f.q} className="border-b border-g-200">
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-6 py-5 text-left"
                >
                  <span className="text-[18px] font-semibold text-ink">{f.q}</span>
                  <span className="shrink-0 text-accent-700">
                    {isOpen ? (
                      <Minus size={24} strokeWidth={2} />
                    ) : (
                      <Plus size={24} strokeWidth={2} />
                    )}
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="max-w-[64ch] pb-5 text-[15px] leading-[1.6] text-g-700">
                        {f.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
