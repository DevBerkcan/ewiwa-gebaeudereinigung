"use client";

import { Star } from "lucide-react";
import { reviews } from "@/lib/site";
import { SectionHead } from "@/components/ui/SectionHead";
import { AnimatedGroup } from "@/components/ui/Reveal";

export function Testimonials() {
  return (
    <section id="referenzen" className="bg-white py-[72px] min-[880px]:py-[90px]">
      <div className="container-x">
        <SectionHead
          eyebrow="Referenzen"
          title="Wenn niemand mehr über die Reinigung spricht."
        />

        <AnimatedGroup className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3">
          {reviews.map((r) => (
            <figure
              key={r.name}
              className="flex h-full flex-col rounded-lg border border-g-200 bg-white p-7 transition-[border-color,box-shadow] duration-200 ease-smooth hover:border-accent-300 hover:shadow-card"
            >
              <div className="flex gap-0.5" aria-label="5 von 5 Sternen">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    size={16}
                    className="fill-accent text-accent"
                    strokeWidth={0}
                  />
                ))}
              </div>
              <blockquote className="mt-4 flex-1 font-head text-[16px] leading-[1.5] text-ink">
                „{r.quote}"
              </blockquote>
              <figcaption className="mt-6 flex items-center gap-3">
                <span className="grid h-[38px] w-[38px] place-items-center rounded-full bg-g-200 font-head text-[13px] font-semibold text-g-700">
                  {r.initials}
                </span>
                <span className="leading-tight">
                  <span className="block text-[14px] font-semibold text-ink">
                    {r.name}
                  </span>
                  <span className="block text-[12px] text-g-500">{r.role}</span>
                </span>
              </figcaption>
            </figure>
          ))}
        </AnimatedGroup>
      </div>
    </section>
  );
}
