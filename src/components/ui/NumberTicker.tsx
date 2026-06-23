"use client";

import { useEffect, useRef } from "react";
import {
  animate,
  useInView,
  useMotionValue,
  useReducedMotion,
} from "framer-motion";

/**
 * Zählt eine Zahl beim Eintreten in den Viewport hoch (Magic-UI-Pattern).
 * Unterstützt Prefix/Suffix (z. B. "< " und " h").
 */
export function NumberTicker({
  value,
  prefix = "",
  suffix = "",
  duration = 1.6,
  className,
}: {
  value: number;
  prefix?: string;
  suffix?: string;
  duration?: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const mv = useMotionValue(0);
  const reduce = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (reduce || !inView) {
      if (reduce) el.textContent = `${prefix}${value}${suffix}`;
      return;
    }

    const controls = animate(mv, value, {
      duration,
      ease: [0.22, 1, 0.36, 1],
      onUpdate(latest) {
        el.textContent = `${prefix}${Math.round(latest)}${suffix}`;
      },
    });
    return () => controls.stop();
  }, [inView, value, prefix, suffix, duration, mv, reduce]);

  return (
    <span ref={ref} className={className}>
      {prefix}
      {reduce ? value : 0}
      {suffix}
    </span>
  );
}
