import {
  ArrowRight,
  ClipboardCheck,
  RefreshCw,
  UserRoundCheck,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";

const promises = [
  {
    icon: UserRoundCheck,
    title: "Fester Objektleiter",
    text: "Eine verantwortliche Person kennt Ihr Objekt, Ihr Team und jede Besonderheit.",
  },
  {
    icon: ClipboardCheck,
    title: "Dokumentierte Qualität",
    text: "Klare Leistungsverzeichnisse und regelmäßige Kontrollen machen Qualität messbar.",
  },
  {
    icon: RefreshCw,
    title: "Verlässliche Vertretung",
    text: "Bei Urlaub oder Krankheit läuft die Reinigung ohne Unterbrechung weiter.",
  },
] as const;

export function About() {
  return (
    <section
      id="ueber-uns"
      className="overflow-hidden bg-white py-[72px] min-[880px]:py-[90px]"
    >
      <div className="container-x grid items-center gap-12 min-[880px]:grid-cols-[.92fr_1.08fr] min-[880px]:gap-16">
        <Reveal>
          <p className="eyebrow">Über EWIWA</p>
          <h2 className="h2 mt-3">Sauberkeit entsteht nicht durch Zufall.</h2>
          <p className="lead mt-5 max-w-[46ch]">
            Wir organisieren Gebäudereinigung so, dass sie in Ihrem Alltag nicht
            auffällt — außer am Ergebnis. Mit festen Zuständigkeiten, eingespielten
            Teams und einem klaren System für jedes Objekt.
          </p>

          <blockquote className="mt-7 border-l-2 border-accent pl-5 font-head text-[19px] font-semibold leading-[1.45] text-ink">
            Persönlich in der Betreuung. Planbar im Ablauf. Nachweisbar in der
            Qualität.
          </blockquote>

          <div className="mt-8">
            <Button href="#kontakt" variant="secondary" size="lg">
              Persönlich kennenlernen
              <ArrowRight size={18} strokeWidth={2} />
            </Button>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="relative rounded-xl border border-g-200 bg-g-50 p-6 shadow-card sm:p-8">
            <div
              aria-hidden="true"
              className="absolute -right-20 -top-20 h-56 w-56 rounded-full bg-accent-50 blur-3xl"
            />

            <div className="relative flex items-center justify-between gap-5 border-b border-g-200 pb-6">
              <div>
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[.16em] text-accent-700">
                  Unser Versprechen
                </p>
                <p className="mt-2 font-head text-[24px] font-bold tracking-tighter2 text-ink">
                  Ihr Objekt in festen Händen.
                </p>
              </div>
              <span
                aria-hidden="true"
                className="grid h-14 w-14 shrink-0 place-items-center rounded-lg bg-deep font-head text-[20px] font-extrabold tracking-[-.05em] text-white"
              >
                EW
              </span>
            </div>

            <ul className="relative mt-2 divide-y divide-g-200">
              {promises.map(({ icon: Icon, title, text }) => (
                <li key={title} className="flex gap-4 py-5 last:pb-0">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-md bg-accent-50 text-accent-700">
                    <Icon size={20} strokeWidth={1.8} aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block font-head text-[16px] font-bold text-ink">
                      {title}
                    </span>
                    <span className="mt-1 block text-[14px] leading-[1.55] text-g-500">
                      {text}
                    </span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
