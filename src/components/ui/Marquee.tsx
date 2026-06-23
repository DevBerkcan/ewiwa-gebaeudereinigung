"use client";

import { cn } from "@/lib/utils";

/**
 * Endlos-Marquee im Magic-UI-Stil. Dupliziert die Kinder für nahtlosen Loop.
 * Pausiert bei Hover, respektiert reduced-motion (CSS).
 */
export function Marquee({
  children,
  className,
  duration = "32s",
  gap = "3rem",
}: {
  children: React.ReactNode;
  className?: string;
  duration?: string;
  gap?: string;
}) {
  return (
    <div
      className={cn(
        "marquee-pause group relative flex w-full overflow-hidden",
        className
      )}
      style={
        {
          "--marquee-duration": duration,
          "--marquee-gap": gap,
        } as React.CSSProperties
      }
    >
      {[0, 1].map((i) => (
        <div
          key={i}
          aria-hidden={i === 1}
          className="marquee-track flex shrink-0 animate-marquee items-center"
          style={{ gap, paddingRight: gap }}
        >
          {children}
        </div>
      ))}

      {/* Edge-Fades */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-white to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-20 bg-gradient-to-l from-white to-transparent" />
    </div>
  );
}
