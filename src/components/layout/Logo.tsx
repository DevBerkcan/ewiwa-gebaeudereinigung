import { cn } from "@/lib/utils";

/**
 * Logo: Petrol-Quadrat (Radius 8px) mit innerem Aqua-Ring + Wortmarke "EWIWA"
 * in Schibsted Grotesk 700. Aus Markup reproduziert (Handoff §Assets).
 */
export function Logo({
  dark = false,
  className,
}: {
  dark?: boolean;
  className?: string;
}) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <span
        aria-hidden
        className="relative grid h-8 w-8 place-items-center rounded-[8px] bg-deep"
      >
        <span className="h-3.5 w-3.5 rounded-full border-[2px] border-accent-300" />
      </span>
      <span
        className={cn(
          "font-head text-[19px] font-bold tracking-[-0.02em]",
          dark ? "text-white" : "text-ink"
        )}
      >
        EWIWA
      </span>
    </span>
  );
}
