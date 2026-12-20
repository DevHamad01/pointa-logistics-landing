import clsx from "clsx";
import { logos } from "@/lib/content";

// Each wordmark gets its own type treatment so the strip reads like real brand logos.
const styles = [
  "font-display font-semibold tracking-[-0.04em] text-[22px]",
  "font-serif italic text-[22px]",
  "font-sans font-black tracking-[0.18em] text-[15px]",
  "font-display font-medium tracking-[-0.02em] text-[23px]",
  "font-serif font-bold text-[20px]",
  "font-sans font-extrabold italic tracking-[0.06em] text-[18px]",
  "font-display font-light tracking-[0.02em] text-[22px]",
  "font-sans font-semibold tracking-[0.12em] uppercase text-[14px]",
];

export default function LogoMarquee() {
  const row = logos.map((name, i) => (
    <li key={name} className={clsx("shrink-0 px-10 text-ink/30 transition-colors hover:text-ink/70 lg:px-14", styles[i % styles.length])}>
      {name}
    </li>
  ));

  return (
    <div className="relative mt-6 border-t border-line/70 py-8 lg:mt-2">
      <p className="sr-only">Trusted by logistics teams worldwide</p>
      <div className="relative overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]">
        <ul className="flex w-max animate-marquee items-center hover:[animation-play-state:paused] motion-reduce:animate-none">
          {row}
          {/* duplicate for a seamless loop */}
          {logos.map((name, i) => (
            <li
              key={`dup-${name}`}
              aria-hidden
              className={clsx("shrink-0 px-10 text-ink/30 lg:px-14", styles[i % styles.length])}
            >
              {name}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
