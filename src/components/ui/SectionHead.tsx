import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

export function SectionHead({
  eyebrow,
  title,
  subline,
  center,
  dark,
  className,
}: {
  eyebrow: string;
  title: React.ReactNode;
  subline?: string;
  center?: boolean;
  dark?: boolean;
  className?: string;
}) {
  return (
    <Reveal
      className={cn(
        "max-w-[620px]",
        center && "mx-auto text-center",
        className
      )}
    >
      <p className={dark ? "eyebrow-dark" : "eyebrow"}>{eyebrow}</p>
      <h2 className={cn("mt-3", dark ? "h2-light" : "h2")}>{title}</h2>
      {subline && (
        <p
          className={cn(
            "mt-4 text-[18px] leading-[1.6]",
            dark ? "text-white/70" : "text-g-700"
          )}
        >
          {subline}
        </p>
      )}
    </Reveal>
  );
}
