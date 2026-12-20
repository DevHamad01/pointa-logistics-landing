"use client";

import { useRef, type ElementType, type ReactNode } from "react";
import { gsap, SplitText, useGSAP, prefersReducedMotion } from "@/lib/gsap";

type Props = {
  children: ReactNode;
  as?: ElementType;
  className?: string;
  delay?: number;
  /** ScrollTrigger start. Pass null to play immediately on mount. */
  start?: string | null;
  id?: string;
};

/** Heading whose lines slide up out of a mask. Re-splits on resize. */
export default function SplitHeading({ children, as: Tag = "h2", className, delay = 0, start = "top 85%", id }: Props) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      if (prefersReducedMotion()) {
        gsap.set(el, { autoAlpha: 1 });
        return;
      }

      let played = false;
      const split = SplitText.create(el, {
        type: "lines",
        mask: "lines",
        linesClass: "split-line",
        autoSplit: true,
        onSplit(self) {
          gsap.set(el, { autoAlpha: 1 });
          // After the first play, a re-split (resize, font swap) must not hide the text again.
          if (played) return;
          return gsap.fromTo(
            self.lines,
            { yPercent: 105 },
            {
              yPercent: 0,
              duration: 1.25,
              stagger: 0.09,
              delay,
              onStart: () => {
                played = true;
              },
              scrollTrigger: start ? { trigger: el, start, once: true } : undefined,
            },
          );
        },
      });

      return () => split.revert();
    },
    { scope: ref },
  );

  return (
    <Tag ref={ref} id={id} className={className} data-split="">
      {children}
    </Tag>
  );
}
