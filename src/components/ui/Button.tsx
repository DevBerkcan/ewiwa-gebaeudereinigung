"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "ghost" | "dark";
type Size = "md" | "lg" | "block";

const base =
  "inline-flex items-center justify-center gap-2 font-body font-semibold rounded-sm " +
  "transition-[transform,background-color,border-color,box-shadow] duration-200 ease-smooth " +
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/55 " +
  "focus-visible:ring-offset-2 active:scale-[.98] disabled:opacity-60 disabled:pointer-events-none " +
  "select-none whitespace-nowrap";

const variants: Record<Variant, string> = {
  // Aqua-Fläche, DUNKLER Text (Kontrast-Regel: nie weiß auf Aqua)
  primary:
    "bg-accent text-ontint hover:bg-accent-600 focus-visible:ring-offset-white shadow-[0_2px_12px_rgba(20,184,166,.25)]",
  // Outline auf hell
  secondary:
    "bg-white text-ink border border-g-300 hover:border-accent-300 hover:text-accent-700 focus-visible:ring-offset-white",
  ghost:
    "bg-transparent text-accent-700 hover:bg-accent-50 focus-visible:ring-offset-white",
  // Aqua-Fläche auf Petrol-Sektion
  dark: "bg-accent text-ontint hover:bg-accent-600 focus-visible:ring-offset-deep",
};

const sizes: Record<Size, string> = {
  md: "h-11 px-5 text-[15px]",
  lg: "h-12 px-6 text-[15px]",
  block: "h-12 w-full px-6 text-[15px]",
};

type CommonProps = {
  variant?: Variant;
  size?: Size;
  className?: string;
  children: React.ReactNode;
};

type AsButton = CommonProps &
  React.ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined };
type AsLink = CommonProps &
  React.AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };

export function Button(props: AsButton | AsLink) {
  const {
    variant = "primary",
    size = "md",
    className,
    children,
    ...rest
  } = props as CommonProps & Record<string, unknown>;

  const classes = cn(base, variants[variant], sizes[size], className);

  if ("href" in props && props.href) {
    return (
      <a className={classes} {...(rest as React.AnchorHTMLAttributes<HTMLAnchorElement>)}>
        {children}
      </a>
    );
  }
  return (
    <button className={classes} {...(rest as React.ButtonHTMLAttributes<HTMLButtonElement>)}>
      {children}
    </button>
  );
}
