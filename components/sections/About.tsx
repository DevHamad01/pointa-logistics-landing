"use client";

import { useRef } from "react";
import Image from "next/image";
import Counter from "@/components/ui/Counter";
import { about } from "@/lib/content";
import { assets } from "@/lib/assets";
import { gsap, SplitText, useGSAP, MQ } from "@/lib/gsap";

export default function About() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(MQ.motion, () => {
        // Container swings into place as the section scrolls through.
        gsap.fromTo(
          "[data-about-container]",
          { rotate: -14, yPercent: 8, xPercent: 8 },
          {
            rotate: 0,
            yPercent: -6,
            xPercent: 0,
            ease: "none",
            scrollTrigger: { trigger: ref.current, start: "top bottom", end: "bottom top", scrub: 1 },
          },
        );

        // Paragraph words light up one by one while scrolling.
        const split = SplitText.create("[data-about-lead]", { type: "words" });
        gsap.set("[data-about-lead]", { autoAlpha: 1 });
        gsap.fromTo(
          split.words,
          { opacity: 0.12 },
          {
            opacity: 1,
            stagger: 0.08,
            ease: "none",
            scrollTrigger: { trigger: "[data-about-lead]", start: "top 85%", end: "bottom 45%", scrub: true },
          },
        );

        // Grid lines draw, then cells rise.
        gsap.fromTo(
          "[data-line-x]",
          { scaleX: 0 },
          { scaleX: 1, duration: 1.4, stagger: 0.12, scrollTrigger: { trigger: "[data-stats]", start: "top 85%", once: true } },
        );
        gsap.fromTo(
          "[data-line-y]",
          { scaleY: 0 },
          { scaleY: 1, duration: 1.4, delay: 0.2, scrollTrigger: { trigger: "[data-stats]", start: "top 85%", once: true } },
        );
        gsap.fromTo(
          "[data-stat]",
          { autoAlpha: 0, y: 30 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 1.1,
            stagger: 0.1,
            delay: 0.25,
            scrollTrigger: { trigger: "[data-stats]", start: "top 85%", once: true },
          },
        );

        return () => split.revert();
      });

      mm.add(MQ.reduce, () => {
        gsap.set(["[data-about-lead]", "[data-stat]"], { autoAlpha: 1 });
      });
    },
    { scope: ref },
  );

  return (
    <section id="about" ref={ref} className="relative overflow-hidden bg-white py-24 lg:py-36">
      <div className="container-x grid items-center gap-14 lg:grid-cols-12">
        <div className="relative z-10 lg:col-span-5">
          <p
            data-about-lead
            data-reveal=""
            className="font-display text-[clamp(24px,2.3vw,34px)] leading-[1.18] font-medium tracking-[-0.025em] text-ink"
          >
            {about.lead}
            <span className="text-faint">{about.rest}</span>
          </p>

          {/* 2×2 stats grid with drawn rules */}
          <div data-stats className="relative mt-14 grid max-w-[460px] grid-cols-2">
            <span data-line-x aria-hidden className="absolute inset-x-0 top-0 h-px origin-left bg-line" />
            <span data-line-x aria-hidden className="absolute inset-x-0 top-1/2 h-px origin-left bg-line" />
            <span data-line-x aria-hidden className="absolute inset-x-0 bottom-0 h-px origin-left bg-line" />
            <span data-line-y aria-hidden className="absolute inset-y-0 left-1/2 w-px origin-top bg-line" />
            {about.stats.map((s) => (
              <div key={s.label} data-stat data-reveal="" className="px-6 py-8 first:pl-0 [&:nth-child(odd)]:pl-0">
                <Counter
                  value={s.value}
                  suffix={s.suffix}
                  className="block font-display text-[clamp(40px,4vw,56px)] leading-none font-medium tracking-[-0.045em] text-brand"
                />
                <p className="mt-3 text-[12px] text-muted">{s.label}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="relative lg:col-span-7">
          <div data-about-container className="relative mx-auto aspect-[7/8] w-full max-w-[640px] lg:-mr-10 lg:ml-auto">
            <Image
              src={assets.containerAngle.src}
              alt={assets.containerAngle.alt}
              fill
              sizes="(max-width: 1024px) 90vw, 640px"
              className="object-contain drop-shadow-[0_40px_60px_rgb(0_0_0/0.18)]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
