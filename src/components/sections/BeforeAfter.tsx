"use client";

import { useCallback, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";

export function BeforeAfter() {
  const [pos, setPos] = useState(55);
  const ref = useRef<HTMLDivElement>(null);

  const setFromClientX = useCallback((clientX: number) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const p = ((clientX - r.left) / r.width) * 100;
    setPos(Math.max(2, Math.min(98, p)));
  }, []);

  const onPointerDown = (e: React.PointerEvent) => {
    (e.currentTarget as HTMLElement).setPointerCapture?.(e.pointerId);
    setFromClientX(e.clientX);
  };
  const onPointerMove = (e: React.PointerEvent) => {
    if (e.buttons !== 1) return;
    setFromClientX(e.clientX);
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowLeft") setPos((p) => Math.max(2, p - 2));
    if (e.key === "ArrowRight") setPos((p) => Math.min(98, p + 2));
  };

  return (
    <section className="bg-white py-[72px] min-[880px]:py-[90px]">
      <div className="container-x grid items-center gap-10 min-[880px]:grid-cols-[.9fr_1.1fr] min-[880px]:gap-12">
        <Reveal>
          <p className="eyebrow">Sichtbares Ergebnis</p>
          <h2 className="h2 mt-3">Der Unterschied, den man sofort sieht.</h2>
          <p className="lead mt-4 max-w-[44ch]">
            Ziehen Sie den Regler und sehen Sie selbst: vom genutzten Zustand zur
            makellosen Fläche. Genau dieses Ergebnis dokumentieren wir bei jeder
            Grundreinigung.
          </p>
          <div className="mt-7">
            <Button href="#kontakt" variant="secondary" size="lg">
              Begehung vereinbaren
            </Button>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          {/* Slider */}
          <div
            ref={ref}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            className="relative h-[300px] w-full select-none overflow-hidden rounded-lg border border-g-200 min-[880px]:h-[360px]"
            style={{ touchAction: "none", cursor: "ew-resize" }}
          >
            {/* Vorher (unten liegend) */}
            <div className="absolute inset-0 bg-[linear-gradient(135deg,#46504c,#6b7672)]">
              <div
                className="absolute inset-0 opacity-[.18]"
                style={{
                  backgroundImage:
                    "radial-gradient(circle at 30% 40%, rgba(0,0,0,.5) 0 2px, transparent 3px), radial-gradient(circle at 70% 70%, rgba(0,0,0,.4) 0 2px, transparent 3px)",
                  backgroundSize: "60px 60px",
                }}
              />
              <span className="absolute bottom-4 left-4 rounded-full bg-black/35 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-[.16em] text-white/90 backdrop-blur-sm">
                Vorher
              </span>
            </div>

            {/* Nachher (geclippt) */}
            <div
              className="absolute inset-0 bg-[linear-gradient(135deg,#0F4A46,#14B8A6)]"
              style={{ clipPath: `inset(0 0 0 ${pos}%)` }}
            >
              <div className="absolute inset-0 [background:radial-gradient(120%_90%_at_75%_10%,rgba(255,255,255,.22),transparent_60%)]" />
              <span className="absolute bottom-4 right-4 rounded-full bg-white/15 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-[.16em] text-white backdrop-blur-sm">
                Nachher
              </span>
            </div>

            {/* Trenner */}
            <div
              className="absolute inset-y-0 w-[3px] -translate-x-1/2 bg-white"
              style={{ left: `${pos}%` }}
            />

            {/* Griff */}
            <button
              type="button"
              aria-label="Vergleich anpassen"
              aria-valuenow={Math.round(pos)}
              aria-valuemin={2}
              aria-valuemax={98}
              role="slider"
              onKeyDown={onKeyDown}
              className="absolute top-1/2 grid h-11 w-11 -translate-x-1/2 -translate-y-1/2 cursor-ew-resize place-items-center rounded-full bg-white text-deep shadow-float focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              style={{ left: `${pos}%` }}
            >
              <ChevronLeft size={15} strokeWidth={2.5} className="-mr-1" />
              <ChevronRight size={15} strokeWidth={2.5} className="-ml-1" />
            </button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
