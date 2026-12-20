"use client";

import { useRef } from "react";
import SplitHeading from "@/components/ui/SplitHeading";
import Reveal from "@/components/ui/Reveal";
import ScaledFrame from "@/components/ui/ScaledFrame";
import Dashboard, { DASHBOARD_H, DASHBOARD_W } from "@/components/mockups/Dashboard";
import { platform } from "@/lib/content";
import { gsap, useGSAP, MQ } from "@/lib/gsap";

export default function Platform() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        // The dashboard tilts back flat as it scrolls into view.
        gsap.fromTo(
          "[data-dash]",
          { rotateX: 24, scale: 0.86, yPercent: 6 },
          {
            rotateX: 0,
            scale: 1,
            yPercent: 0,
            ease: "none",
            scrollTrigger: { trigger: "[data-dash-wrap]", start: "top bottom", end: "top 18%", scrub: 1 },
          },
        );

        const panels = gsap.timeline({ scrollTrigger: { trigger: "[data-dash-wrap]", start: "top 55%", once: true } });
        panels
          .fromTo("[data-dash-panel]", { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, stagger: 0.08, duration: 0.9 })
          .fromTo("[data-dash-vehicle]", { autoAlpha: 0, y: 18 }, { autoAlpha: 1, y: 0, stagger: 0.05, duration: 0.7 }, 0.3)
          .fromTo("[data-dash-load]", { width: "0%" }, { width: "83%", duration: 1.6, ease: "power3.inOut" }, 0.4)
          .fromTo("[data-dash-knob]", { left: "0%" }, { left: "83%", duration: 1.6, ease: "power3.inOut" }, 0.4);
      });
    },
    { scope: ref },
  );

  return (
    <section id="platform" ref={ref} className="overflow-hidden bg-white py-24 lg:py-36">
      <div className="container-x">
        <div className="mx-auto max-w-[640px] text-center">
          <Reveal y={12} className="eyebrow">
            {platform.eyebrow}
          </Reveal>
          <SplitHeading className="h-display mx-auto mt-5 max-w-[520px] text-[clamp(32px,3.6vw,52px)] leading-[1.04]">
            {platform.title}
          </SplitHeading>
          <Reveal delay={0.15} className="mx-auto mt-5 max-w-[470px] text-[14px] leading-[1.55] text-muted">
            {platform.sub}
          </Reveal>
        </div>

        <div data-dash-wrap className="mt-14 [perspective:1600px] lg:mt-20">
          <div data-dash className="origin-top will-change-transform">
            <ScaledFrame width={DASHBOARD_W} height={DASHBOARD_H}>
              <Dashboard />
            </ScaledFrame>
          </div>
        </div>

        <Reveal
          stagger={0.1}
          className="mx-auto mt-16 grid max-w-[1280px] gap-10 sm:grid-cols-2 lg:mt-20 lg:grid-cols-4 lg:gap-8"
        >
          {platform.features.map((f) => (
            <div key={f.n}>
              <span className="grid h-[22px] w-[26px] place-items-center rounded-[6px] bg-brand text-[10px] font-semibold text-white">
                {f.n}
              </span>
              <h3 className="mt-5 font-display text-[17px] font-medium tracking-[-0.02em]">{f.title}</h3>
              <p className="mt-2 max-w-[270px] text-[13px] leading-[1.55] text-muted">{f.body}</p>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
