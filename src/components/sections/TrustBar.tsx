"use client";

import { stats } from "@/lib/site";
import { NumberTicker } from "@/components/ui/NumberTicker";
import { Reveal } from "@/components/ui/Reveal";

export function TrustBar() {
  return (
    <section className="border-y border-g-100 bg-white">
      <div className="container-x flex flex-col gap-8 py-8 lg:flex-row lg:items-center lg:justify-between lg:gap-6">
        <Reveal blur={false} className="shrink-0">
          <p className="max-w-[18ch] text-[14px] font-medium text-g-500">
            Vertraut von Verwaltungen, Praxen &amp; Kanzleien
          </p>
        </Reveal>

        <dl className="grid grid-cols-2 gap-x-6 gap-y-6 sm:grid-cols-4 lg:gap-x-10">
          {stats.map((s) => (
            <Reveal key={s.label} blur={false} className="text-left">
              <dt className="sr-only">{s.label}</dt>
              <dd className="font-head text-[26px] font-bold leading-none text-ink">
                <NumberTicker value={s.value} prefix={s.prefix} suffix={s.suffix} />
              </dd>
              <p className="mt-1.5 text-[12px] text-g-500">{s.label}</p>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  );
}
