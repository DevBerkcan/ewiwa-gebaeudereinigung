"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { nav } from "@/lib/site";
import { Logo } from "./Logo";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Body-Scroll sperren, wenn Overlay offen
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 h-[72px] w-full border-b transition-[box-shadow,background-color] duration-[250ms]",
        "border-g-100 bg-white/[.86] backdrop-blur-[12px]",
        scrolled ? "shadow-nav" : "shadow-none"
      )}
    >
      <div className="container-x flex h-full items-center justify-between">
        <a href="#top" aria-label="EWIWA Startseite" className="focus-ring rounded-md">
          <Logo />
        </a>

        {/* Desktop-Navigation */}
        <nav className="hidden items-center gap-7 lg:flex">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="relative text-[14px] font-medium text-g-700 transition-colors hover:text-ink"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden lg:block">
          <Button href="#kontakt" size="md">
            Angebot anfordern
          </Button>
        </div>

        {/* Burger (Mobile) */}
        <button
          type="button"
          aria-label="Menü öffnen"
          aria-expanded={open}
          onClick={() => setOpen(true)}
          className="focus-ring grid h-10 w-10 place-items-center rounded-md text-ink lg:hidden"
        >
          <Menu size={22} strokeWidth={1.75} />
        </button>
      </div>

      {/* Vollbild-Overlay */}
      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[60] bg-deep-2 text-white lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="container-x flex h-[72px] items-center justify-between">
              <Logo dark />
              <button
                type="button"
                aria-label="Menü schließen"
                onClick={() => setOpen(false)}
                className="focus-ring grid h-10 w-10 place-items-center rounded-md text-white"
              >
                <X size={24} strokeWidth={1.75} />
              </button>
            </div>

            <motion.nav
              className="container-x mt-6 flex flex-col"
              initial="hidden"
              animate="visible"
              variants={{
                visible: { transition: { staggerChildren: 0.07, delayChildren: 0.05 } },
              }}
            >
              {nav.map((item) => (
                <motion.a
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  variants={{
                    hidden: { opacity: 0, y: 16 },
                    visible: { opacity: 1, y: 0 },
                  }}
                  className="border-b border-white/10 py-5 font-head text-[28px] font-semibold tracking-tighter2"
                >
                  {item.label}
                </motion.a>
              ))}
              <motion.div
                className="mt-8"
                variants={{
                  hidden: { opacity: 0, y: 16 },
                  visible: { opacity: 1, y: 0 },
                }}
              >
                <Button href="#kontakt" size="block" variant="dark" onClick={() => setOpen(false)}>
                  Angebot anfordern
                </Button>
              </motion.div>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
