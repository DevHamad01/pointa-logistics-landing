import clsx from "clsx";

/** Pointa mark: a "P" bowl with a route tail. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={clsx("text-brand", className)} aria-hidden>
      <path
        d="M8.2 3.5h6.1a5.6 5.6 0 0 1 0 11.2h-3.6"
        fill="none"
        stroke="currentColor"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      <path d="M9.6 9.1 4.2 20.5" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" />
    </svg>
  );
}

export default function Logo({ className, tone = "dark" }: { className?: string; tone?: "dark" | "light" }) {
  return (
    <a href="#top" aria-label="Pointa home" className={clsx("inline-flex items-center gap-1.5", className)}>
      <LogoMark className="size-[22px]" />
      <span
        className={clsx(
          "font-display text-[21px] font-medium tracking-[-0.04em]",
          tone === "dark" ? "text-ink" : "text-white",
        )}
      >
        pointa
      </span>
    </a>
  );
}
