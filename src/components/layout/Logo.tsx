import { cn } from "@/lib/utils";

/**
 * EWIWA Bild- und Wortmarke.
 * Das Monogramm verbindet das E mit einer dynamischen Wischbewegung und einem
 * Glanzpunkt. Die reine SVG-Konstruktion bleibt auf Retina-Displays scharf.
 */
export function Logo({
  dark = false,
  className,
}: {
  dark?: boolean;
  className?: string;
}) {
  return (
    <span className={cn("inline-flex items-center gap-3.5", className)}>
      <svg
        aria-hidden="true"
        viewBox="0 0 48 48"
        className="h-10 w-10 shrink-0 drop-shadow-[0_5px_10px_rgba(8,30,28,0.16)]"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <rect width="48" height="48" rx="15" fill="#0B3D3A" />
        <path
          d="M3 31C12.5 22 22 22.5 31 27.5C36.5 30.6 41.2 29.3 48 23.5V48H3V31Z"
          fill="#0F4A46"
        />
        <path
          d="M12.5 14.5H27M12.5 23.75H23.5M12.5 33H27"
          stroke="white"
          strokeWidth="3.8"
          strokeLinecap="round"
        />
        <path
          d="M8.5 31.75C16.2 27.2 24.1 27.5 30.5 31C35.3 33.6 39.5 32.8 43 29.75"
          stroke="#5FD7C5"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <path
          d="M36.25 8.5C36.25 11.55 33.55 14.25 30.5 14.25C33.55 14.25 36.25 16.95 36.25 20C36.25 16.95 38.95 14.25 42 14.25C38.95 14.25 36.25 11.55 36.25 8.5Z"
          fill="#5FD7C5"
        />
        <circle cx="39.5" cy="22.5" r="1.4" fill="#14B8A6" />
        <path
          d="M6 13C6 9.13 9.13 6 13 6H25"
          stroke="white"
          strokeOpacity="0.13"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>

      <span className="flex flex-col">
        <span
          className={cn(
            "font-head text-[22px] font-extrabold leading-[0.88] tracking-[-0.055em]",
            dark ? "text-white" : "text-ink"
          )}
        >
          EWI
          <span className={dark ? "text-accent-300" : "text-accent-700"}>W</span>
          A
        </span>
        <span
          className={cn(
            "mt-1.5 font-body text-[7px] font-bold uppercase leading-none tracking-[0.205em]",
            dark ? "text-accent-300" : "text-g-500"
          )}
        >
          Gebäudereinigung
        </span>
      </span>
    </span>
  );
}
