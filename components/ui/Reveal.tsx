"use client";

import { useRef, type ElementType, type ReactNode } from "react";
import { gsap, useGSAP, MQ } from "@/lib/gsap";

type Props = {
  children: ReactNode;
  as?: ElementType;
  className?: string;
  /** Animate direct children one after another instead of the wrapper. */
  stagger?: number;
  delay?: number;
  y?: number;
  /** ScrollTrigger start. Pass null to play immediately on mount. */
  start?: string | null;
};

/** Fade + rise into view when scrolled to. */
export default function Reveal({
  children,
  as: Tag = "div",
  className,
  stagger,
  delay = 0,
  y = 36,
  start = "top 88%",
}: Props) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const targets = stagger ? Array.from(el.children) : el;
      if (stagger) gsap.set(el, { autoAlpha: 1 });

      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        gsap.fromTo(
          targets,
          { autoAlpha: 0, y },
          {
            autoAlpha: 1,
            y: 0,
            duration: 1.2,
            delay,
            stagger: stagger ?? 0,
            scrollTrigger: start ? { trigger: el, start, once: true } : undefined,
          },
        );
      });
      mm.add(MQ.reduce, () => {
        gsap.set(targets, { autoAlpha: 1 });
      });
    },
    { scope: ref },
  );

  return (
    <Tag ref={ref} className={className} data-reveal="">
      {children}
    </Tag>
  );
}
