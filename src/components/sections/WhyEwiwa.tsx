"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  UserRound,
  BadgeCheck,
  Receipt,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { reasons } from "@/lib/site";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { SectionHead } from "@/components/ui/SectionHead";
import { Reveal } from "@/components/ui/Reveal";

const ICONS: Record<string, LucideIcon> = {
  UserRound,
  BadgeCheck,
  Receipt,
  Zap,
};

function ReasonCard({
  index,
  icon,
  title,
  desc,
}: {
  index: number;
  icon: string;
  title: string;
  desc: string;
}) {
  const Icon = ICONS[icon];
  return (
    <div className="flex h-full flex-col rounded-lg border border-white/10 bg-white/[.03] p-7">
      <div className="flex items-center justify-between">
        <span className="grid h-[46px] w-[46px] place-items-center rounded-md bg-[rgba(95,215,197,.14)]">
          <Icon size={24} strokeWidth={1.75} className="text-accent-300" />
        </span>
        <span className="font-mono text-[12px] font-semibold tracking-[.16em] text-white/30">
          0{index + 1}
        </span>
      </div>
      <h3 className="h4 mt-6 text-white">{title}</h3>
      <p className="mt-2.5 text-[14px] leading-[1.6] text-white/60">{desc}</p>
    </div>
  );
}

export function WhyEwiwa() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const isDesktop = useMediaQuery("(min-width: 1024px)");
  const [enhanced, setEnhanced] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setEnhanced(isDesktop && !reduce);
  }, [isDesktop]);

  useEffect(() => {
    if (!enhanced) return;
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const track = trackRef.current!;
      const getAmount = () =>
        Math.max(0, track.scrollWidth - window.innerWidth + 64);

      gsap.to(track, {
        x: () => -getAmount(),
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: () => "+=" + getAmount(),
          pin: true,
          scrub: 1,
          invalidateOnRefresh: true,
          anticipatePin: 1,
        },
      });
    }, sectionRef);

    const t = setTimeout(() => ScrollTrigger.refresh(), 200);
    return () => {
      clearTimeout(t);
      ctx.revert();
    };
  }, [enhanced]);

  return (
    <section
      ref={sectionRef}
      className="overflow-hidden bg-deep py-[72px] min-[880px]:py-[90px]"
    >
      {enhanced ? (
        /* ---- Desktop: horizontaler GSAP-Pin ---- */
        <div
          ref={trackRef}
          className="flex items-stretch gap-6 pl-[max(2rem,calc((100vw-1180px)/2+2rem))] pr-8 will-change-transform"
        >
          {/* Intro-Panel */}
          <div className="flex w-[440px] shrink-0 flex-col justify-center pr-4">
            <p className="eyebrow-dark">Warum EWIWA</p>
            <h2 className="h2-light mt-3">
              Verlässlichkeit, die man nicht erklären muss.
            </h2>
            <p className="mt-4 max-w-[40ch] text-[18px] leading-[1.6] text-white/70">
              Vier Gründe, warum Verwaltungen und Praxen langfristig bei uns
              bleiben.
            </p>
            <p className="mt-8 font-mono text-[12px] uppercase tracking-[.16em] text-accent-300">
              ← Scrollen →
            </p>
          </div>

          {reasons.map((r, i) => (
            <div key={r.title} className="w-[340px] shrink-0">
              <ReasonCard index={i} {...r} />
            </div>
          ))}
        </div>
      ) : (
        /* ---- Mobile / reduced-motion: Standard-Grid ---- */
        <div className="container-x">
          <SectionHead
            eyebrow="Warum EWIWA"
            title="Verlässlichkeit, die man nicht erklären muss."
            subline="Vier Gründe, warum Verwaltungen und Praxen langfristig bei uns bleiben."
            dark
          />
          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2">
            {reasons.map((r, i) => (
              <Reveal key={r.title} delay={i * 0.06}>
                <ReasonCard index={i} {...r} />
              </Reveal>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
