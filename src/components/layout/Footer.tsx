import { Logo } from "./Logo";
import { site, footerLinks, seals } from "@/lib/site";

export function Footer() {
  return (
    <footer className="bg-deep-2 text-white">
      <div className="container-x py-16">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1.2fr]">
          {/* Marke */}
          <div>
            <Logo dark />
            <p className="mt-4 max-w-[34ch] text-[14px] leading-[1.6] text-white/55">
              Gebäudereinigung mit System. Für Verwaltungen, Praxen und Gewerbe
              im {site.region}.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {seals.map((s) => (
                <span
                  key={s}
                  className="rounded-full border border-[rgba(95,215,197,.4)] px-3 py-1 font-mono text-[11px] font-semibold tracking-[.12em] text-accent-300"
                >
                  {s}
                </span>
              ))}
            </div>
          </div>

          {/* Leistungen */}
          <FooterCol title="Leistungen" items={footerLinks.leistungen} />
          {/* Unternehmen */}
          <FooterCol
            title="Unternehmen"
            items={footerLinks.unternehmen}
            hrefs={["#ueber-uns", "#ablauf", "#referenzen", "#faq", "#kontakt"]}
          />

          {/* Kontakt */}
          <div>
            <h4 className="font-head text-[14px] font-semibold tracking-[.04em] text-white/40">
              Kontakt
            </h4>
            <address className="mt-4 space-y-1 text-[14px] not-italic leading-[1.7] text-white/70">
              <p>{site.address.company}</p>
              <p>{site.address.street}</p>
              <p>{site.address.city}</p>
              <p>
                <a
                  href={site.phoneHref}
                  className="transition-colors hover:text-accent-300"
                >
                  {site.phone}
                </a>
              </p>
            </address>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-white/10 pt-6 text-[13px] text-white/45 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 {site.name} · Gebäudereinigung</p>
          <p className="flex gap-4">
            <a href="#" className="transition-colors hover:text-accent-300">
              Impressum
            </a>
            <a href="#" className="transition-colors hover:text-accent-300">
              Datenschutz
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({
  title,
  items,
  hrefs,
}: {
  title: string;
  items: readonly string[];
  hrefs?: readonly string[];
}) {
  return (
    <div>
      <h4 className="font-head text-[14px] font-semibold tracking-[.04em] text-white/40">
        {title}
      </h4>
      <ul className="mt-4 space-y-2.5">
        {items.map((item, i) => (
          <li key={item}>
            <a
              href={hrefs?.[i] ?? "#leistungen"}
              className="text-[14px] text-white/70 transition-colors hover:text-accent-300"
            >
              {item}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
