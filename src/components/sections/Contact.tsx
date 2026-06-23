"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Phone, Mail, Check } from "lucide-react";
import { objektarten, site } from "@/lib/site";
import { Button } from "@/components/ui/Button";
import { BorderBeam } from "@/components/ui/BorderBeam";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

const schema = z.object({
  name: z.string().min(2, "Bitte geben Sie Ihren Namen an."),
  phone: z.string().optional(),
  email: z.string().email("Bitte geben Sie eine gültige E-Mail-Adresse an."),
  objektart: z.string().min(1),
  message: z.string().optional(),
});
type FormValues = z.infer<typeof schema>;

const fieldBase =
  "w-full rounded-[9px] border border-g-300 bg-white px-[13px] py-[11px] text-[15px] text-ink " +
  "placeholder:text-g-400 transition-colors focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/25";

export function Contact() {
  const [sent, setSent] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { objektart: objektarten[0] },
  });

  const onSubmit = async (data: FormValues) => {
    // An echtes Backend/CRM anbinden — hier Fire-and-forget + Danke-Zustand.
    try {
      await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
    } catch {
      /* Demo: Bestätigung trotzdem zeigen */
    }
    setSent(true);
  };

  return (
    <section id="kontakt" className="bg-deep py-[72px] min-[880px]:py-[90px]">
      <div className="container-x grid items-center gap-12 min-[880px]:grid-cols-2 min-[880px]:gap-[54px]">
        {/* Linke Spalte */}
        <Reveal>
          <p className="eyebrow-dark">Kontakt</p>
          <h2 className="mt-3 font-head text-[clamp(30px,5vw,42px)] font-semibold leading-[1.1] tracking-tighter2 text-white">
            Fordern Sie Ihr unverbindliches Angebot an.
          </h2>
          <p className="mt-4 max-w-[46ch] text-[18px] leading-[1.6] text-white/70">
            Antwort innerhalb von 24 Stunden. Kostenlos, unverbindlich und mit
            konkretem Festpreis für Ihr Objekt.
          </p>

          <div className="mt-8 space-y-4">
            <a
              href={site.phoneHref}
              className="group flex items-center gap-3 text-white"
            >
              <span className="grid h-11 w-11 place-items-center rounded-md bg-[rgba(95,215,197,.14)]">
                <Phone size={20} strokeWidth={1.75} className="text-accent-300" />
              </span>
              <span className="font-head text-[18px] font-semibold tracking-tighter2 transition-colors group-hover:text-accent-300">
                {site.phone}
              </span>
            </a>
            <a
              href={`mailto:${site.email}`}
              className="group flex items-center gap-3 text-white"
            >
              <span className="grid h-11 w-11 place-items-center rounded-md bg-[rgba(95,215,197,.14)]">
                <Mail size={20} strokeWidth={1.75} className="text-accent-300" />
              </span>
              <span className="font-head text-[18px] font-semibold tracking-tighter2 transition-colors group-hover:text-accent-300">
                {site.email}
              </span>
            </a>
          </div>
        </Reveal>

        {/* Rechte Spalte — Formular-Card */}
        <Reveal delay={0.1}>
          <div className="relative overflow-hidden rounded-lg bg-white p-[30px] shadow-form">
            <BorderBeam />
            <AnimatePresence mode="wait">
              {sent ? (
                <motion.div
                  key="thanks"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  className="flex min-h-[420px] flex-col items-center justify-center text-center"
                >
                  <motion.span
                    initial={{ scale: 0.6, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ type: "spring", stiffness: 200, damping: 14 }}
                    className="grid h-16 w-16 place-items-center rounded-full bg-accent-50"
                  >
                    <Check size={30} strokeWidth={2.5} className="text-accent-700" />
                  </motion.span>
                  <h3 className="h3 mt-5">Vielen Dank!</h3>
                  <p className="body-sm mt-2 max-w-[34ch]">
                    Ihre Anfrage ist eingegangen. Wir melden uns innerhalb von 24
                    Stunden bei Ihnen.
                  </p>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  onSubmit={handleSubmit(onSubmit)}
                  noValidate
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="space-y-4"
                >
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <Field label="Name" error={errors.name?.message}>
                      <input
                        {...register("name")}
                        placeholder="Ihr Name"
                        className={cn(fieldBase, errors.name && "border-error")}
                      />
                    </Field>
                    <Field label="Telefon">
                      <input
                        {...register("phone")}
                        placeholder="Optional"
                        className={fieldBase}
                      />
                    </Field>
                  </div>

                  <Field label="E-Mail" error={errors.email?.message}>
                    <input
                      {...register("email")}
                      type="email"
                      placeholder="name@firma.de"
                      className={cn(fieldBase, errors.email && "border-error")}
                    />
                  </Field>

                  <Field label="Objektart">
                    <select {...register("objektart")} className={fieldBase}>
                      {objektarten.map((o) => (
                        <option key={o} value={o}>
                          {o}
                        </option>
                      ))}
                    </select>
                  </Field>

                  <Field label="Nachricht">
                    <textarea
                      {...register("message")}
                      rows={4}
                      placeholder="Fläche, Intervall, Besonderheiten …"
                      className={cn(fieldBase, "resize-none")}
                    />
                  </Field>

                  <Button type="submit" size="block" disabled={isSubmitting}>
                    {isSubmitting ? "Wird gesendet …" : "Angebot anfordern"}
                  </Button>
                  <p className="text-center text-[12px] text-g-500">
                    Kostenlos &amp; unverbindlich · Antwort in 24 h
                  </p>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-[13px] font-medium text-g-700">
        {label}
      </span>
      {children}
      {error && <span className="mt-1 block text-[12px] text-error">{error}</span>}
    </label>
  );
}
