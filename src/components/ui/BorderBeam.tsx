"use client";

import { cn } from "@/lib/utils";

/**
 * BorderBeam — wandernder Aqua-Lichtpunkt entlang der Kartenkante.
 * Dezenter Premium-Akzent (Magic-UI-Pattern), reduced-motion-safe via CSS.
 */
export function BorderBeam({
  className,
  size = 220,
  duration = 7,
  color = "#5FD7C5",
}: {
  className?: string;
  size?: number;
  duration?: number;
  color?: string;
}) {
  return (
    <div
      style={
        {
          "--beam-size": `${size}px`,
          "--beam-duration": `${duration}s`,
          "--beam-color": color,
        } as React.CSSProperties
      }
      className={cn(
        "pointer-events-none absolute inset-0 rounded-[inherit]",
        "[border:1px_solid_transparent]",
        "![mask-clip:padding-box,border-box] ![mask-composite:intersect]",
        "[mask:linear-gradient(transparent,transparent),linear-gradient(white,white)]",
        className
      )}
    >
      <div
        className="absolute aspect-square animate-border-beam"
        style={{
          width: "var(--beam-size)",
          offsetPath: `rect(0 auto auto 0 round var(--beam-size))`,
          background: `linear-gradient(to left, var(--beam-color), transparent 60%)`,
        }}
      />
    </div>
  );
}
