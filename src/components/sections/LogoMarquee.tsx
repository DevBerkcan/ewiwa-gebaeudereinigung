"use client";

import { Building, Stethoscope, Scale, Briefcase, Home, Factory } from "lucide-react";
import { Marquee } from "@/components/ui/Marquee";
import { logos } from "@/lib/site";

const ICONS = [Building, Stethoscope, Scale, Briefcase, Home, Factory];

export function LogoMarquee() {
  return (
    <section className="border-b border-g-100 bg-white py-10">
      <Marquee duration="34s">
        {logos.map((label, i) => {
          const Icon = ICONS[i % ICONS.length];
          return (
            <div
              key={label}
              className="flex items-center gap-2.5 whitespace-nowrap text-g-400"
            >
              <Icon size={20} strokeWidth={1.75} />
              <span className="font-head text-[18px] font-semibold tracking-tighter2">
                {label}
              </span>
            </div>
          );
        })}
      </Marquee>
    </section>
  );
}
