"use client";

import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { ScrollTrigger } from "@/lib/gsap";

/**
 * Renders children at a fixed design width and scales them down to fit the
 * available width, so detailed UI mockups keep exact proportions on every screen.
 */
export default function ScaledFrame({
  width,
  height,
  children,
  className,
}: {
  width: number;
  height: number;
  children: ReactNode;
  className?: string;
}) {
  const outer = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);

  useLayoutEffect(() => {
    const el = outer.current;
    if (!el) return;
    const update = () => setScale(Math.min(1, el.clientWidth / width));
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, [width]);

  // The frame's height changes with its scale, which moves every section below it:
  // re-measure scroll triggers once the new height has been laid out.
  useEffect(() => {
    const id = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => cancelAnimationFrame(id);
  }, [scale]);

  return (
    <div ref={outer} className={className} style={{ aspectRatio: `${width} / ${height}`, maxWidth: width, marginInline: "auto" }}>
      <div style={{ width, height, transform: `scale(${scale})`, transformOrigin: "top left" }}>{children}</div>
    </div>
  );
}
