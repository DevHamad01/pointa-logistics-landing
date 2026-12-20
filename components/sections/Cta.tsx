"use client";

import { useRef } from "react";
import Image from "next/image";
import Button from "@/components/ui/Button";
import SplitHeading from "@/components/ui/SplitHeading";
import Reveal from "@/components/ui/Reveal";
import { cta } from "@/lib/content";
import { assets } from "@/lib/assets";
import { gsap, useGSAP, MQ } from "@/lib/gsap";

const hasPhoto = !assets.ctaWall.src.includes("/placeholders/");

function Door({ side }: { side: "left" | "right" }) {
  return (
    <div
      data-cta-door={side}
      aria-hidden
      className={`bg-corrugated absolute inset-y-0 z-20 w-1/2 brightness-[0.82] ${side === "left" ? "left-0" : "right-0"}`}
    >
      {/* lock rods and handles */}
      {[28, 62].map((x) => (
        <span key={x} className="absolute inset-y-0 w-[6px] bg-black/25 shadow-[1px_0_0_rgb(255_255_255/0.15)]" style={{ left: `${x}%` }}>
          <span className="absolute top-1/2 left-1/2 h-14 w-3 -translate-x-1/2 -translate-y-1/2 rounded-sm bg-black/35" />
        </span>
      ))}
      <span className={`absolute inset-y-0 w-[10px] bg-black/30 ${side === "left" ? "right-0" : "left-0"}`} />
    </div>
  );
}

export default function Cta() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        // Container doors swing open as the section scrolls in.
        const tl = gsap.timeline({
          scrollTrigger: { trigger: ref.current, start: "top 75%", end: "top 15%", scrub: 1 },
        });
        tl.fromTo("[data-cta-door='left']", { xPercent: 0 }, { xPercent: -101, ease: "power2.inOut" }, 0)
          .fromTo("[data-cta-door='right']", { xPercent: 0 }, { xPercent: 101, ease: "power2.inOut" }, 0)
          .fromTo("[data-cta-bg]", { scale: 1.18 }, { scale: 1, ease: "none" }, 0);
      });
      mm.add(MQ.reduce, () => {
        gsap.set("[data-cta-door]", { display: "none" });
      });
    },
    { scope: ref },
  );

  return (
    <section id="contact" ref={ref} className="relative overflow-hidden bg-ink">
      <div className="relative flex min-h-[560px] items-center justify-center lg:min-h-[640px]">
        <div data-cta-bg className="bg-corrugated absolute inset-0">
          {hasPhoto && (
            <Image src={assets.ctaWall.src} alt="" fill sizes="100vw" className="object-cover" />
          )}
        </div>
        <div aria-hidden className="absolute inset-0 bg-[radial-gradient(ellipse_60%_55%_at_50%_50%,rgb(0_0_0/0.22),transparent)]" />
        {/* bottom rail of the container */}
        <div aria-hidden className="absolute inset-x-0 bottom-0 h-5 bg-gradient-to-b from-[#c9400c] to-[#7e2505]" />

        <Door side="left" />
        <Door side="right" />

        <div className="relative z-10 px-6 py-24 text-center text-white">
          <SplitHeading className="h-display mx-auto max-w-[760px] text-[clamp(34px,4.4vw,64px)] leading-[1.02]" start="top 70%">
            {cta.title[0]}
            <br />
            {cta.title[1]}
          </SplitHeading>
          <Reveal start="top 70%" delay={0.2} className="mx-auto mt-6 max-w-[420px] text-[14px] leading-[1.55] text-white/85">
            {cta.sub}
          </Reveal>
          <Reveal start="top 75%" delay={0.3} className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Button href="mailto:hello@pointa.example">Let&apos;s Talk</Button>
            <Button href="#top" variant="light">
              Get Started
            </Button>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
