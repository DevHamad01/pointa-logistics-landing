"use client";

import { useRef } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";

type Props = {
  value: number;
  suffix?: string;
  className?: string;
  duration?: number;
  delay?: number;
  /** ScrollTrigger start. Pass null to start on mount. */
  start?: string | null;
};

/** Counts from 0 to `value` when it comes into view. Renders the final value on the server. */
export default function Counter({ value, suffix = "", className, duration = 2, delay = 0, start = "top 90%" }: Props) {
  const ref = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el || prefersReducedMotion()) return;
      const state = { n: 0 };
      el.textContent = `0${suffix}`;
      gsap.to(state, {
        n: value,
        duration,
        delay,
        ease: "power3.out",
        onUpdate: () => {
          el.textContent = `${Math.round(state.n)}${suffix}`;
        },
        scrollTrigger: start ? { trigger: el, start, once: true } : undefined,
      });
    },
    { scope: ref },
  );

  return (
    <span ref={ref} className={className} style={{ fontVariantNumeric: "tabular-nums" }}>
      {value}
      {suffix}
    </span>
  );
}
