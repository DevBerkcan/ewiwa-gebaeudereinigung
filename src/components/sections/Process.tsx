"use client";

import { steps } from "@/lib/site";
import { SectionHead } from "@/components/ui/SectionHead";
import { AnimatedGroup } from "@/components/ui/Reveal";

export function Process() {
  return (
    <section id="ablauf" className="bg-g-50 py-[72px] min-[880px]:py-[90px]">
      <div className="container-x">
        <SectionHead
          center
          eyebrow="So einfach geht's"
          title="In vier Schritten zu sauberen Räumen."
        />

        <div className="relative mt-14">
          {/* Verbindungslinie (Desktop) */}
          <div
            aria-hidden
            className="absolute left-0 right-0 top-[14px] hidden h-px bg-g-200 lg:block"
          />
          <AnimatedGroup className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((s) => (
              <div key={s.no} className="relative">
                <span
                  aria-hidden
                  className="mb-5 hidden h-7 w-7 place-items-center rounded-full border border-accent-300 bg-g-50 lg:grid"
                >
                  <span className="h-2 w-2 rounded-full bg-accent" />
                </span>
                <p className="font-mono text-[13px] font-semibold tracking-[.12em] text-accent">
                  Schritt {s.no}
                </p>
                <h3 className="h4 mt-2 text-ink">{s.title}</h3>
                <p className="body-sm mt-2 max-w-[34ch]">{s.desc}</p>
              </div>
            ))}
          </AnimatedGroup>
        </div>
      </div>
    </section>
  );
}
