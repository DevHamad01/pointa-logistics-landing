"use client";

import { useRef } from "react";
import Image from "next/image";
import Button from "@/components/ui/Button";
import SplitHeading from "@/components/ui/SplitHeading";
import Reveal from "@/components/ui/Reveal";
import SectionCard from "@/components/ui/SectionCard";
import LogoMarquee from "./LogoMarquee";
import { hero } from "@/lib/content";
import { assets } from "@/lib/assets";
import { gsap, useGSAP, MQ } from "@/lib/gsap";

export default function Hero() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(MQ.motion, () => {
        // Entrance: the truck drives in from the right, then the stat card pops.
        gsap.fromTo(
          "[data-hero-truck]",
          { xPercent: 28, autoAlpha: 0 },
          { xPercent: 0, autoAlpha: 1, duration: 1.9, delay: 0.35, ease: "expo.out" },
        );
        gsap.fromTo(
          "[data-hero-card]",
          { autoAlpha: 0, scale: 0.85, y: 24, transformOrigin: "50% 100%" },
          { autoAlpha: 1, scale: 1, y: 0, duration: 1.1, delay: 1.25, ease: "back.out(1.6)" },
        );

        // Scroll: the truck keeps driving left and the card drifts up.
        gsap.to("[data-hero-truck-inner]", {
          xPercent: -10,
          ease: "none",
          scrollTrigger: { trigger: ref.current, start: "top top", end: "bottom top", scrub: true },
        });
        gsap.to("[data-hero-card-inner]", {
          y: -70,
          ease: "none",
          scrollTrigger: { trigger: ref.current, start: "top top", end: "bottom top", scrub: true },
        });
        gsap.to("[data-hero-stripes]", {
          yPercent: 12,
          ease: "none",
          scrollTrigger: { trigger: ref.current, start: "top top", end: "bottom top", scrub: true },
        });
      });

      mm.add(MQ.reduce, () => {
        gsap.set(["[data-hero-truck]", "[data-hero-card]"], { autoAlpha: 1 });
      });
    },
    { scope: ref },
  );

  return (
    <section id="top" ref={ref} className="relative overflow-hidden bg-white pt-[118px] lg:pt-[132px]">
      <div data-hero-stripes aria-hidden className="bg-hero-stripes pointer-events-none absolute -inset-y-20 inset-x-0" />

      <div className="container-x relative">
        <div className="grid items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Reveal start={null} delay={0.2} y={16} className="flex items-center gap-2 text-[12px] text-muted">
              <span className="size-1.5 rounded-full bg-brand" />
              {hero.eyebrow}
            </Reveal>
            <SplitHeading
              as="h1"
              start={null}
              delay={0.25}
              className="h-display mt-5 text-[clamp(42px,5.6vw,80px)] leading-[0.98]"
            >
              Move Every Shipment
              <br />
              Forward <span className="text-brand">Without</span>
              <br />
              <span className="text-brand">Blind Spots</span>
            </SplitHeading>
          </div>

          <Reveal start={null} delay={0.6} y={24} className="lg:col-span-4 lg:col-start-9 lg:pb-2">
            <p className="max-w-[330px] text-[15px] leading-[1.5] text-muted">{hero.copy}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button href="#contact">Get Started</Button>
              <Button href="#features" variant="outline">
                See Features
              </Button>
            </div>
          </Reveal>
        </div>

        {/* Truck + floating section card */}
        <div className="relative mx-auto mt-10 w-full max-w-[1240px] lg:mt-4">
          <div data-hero-truck data-reveal="">
            <div data-hero-truck-inner className="relative aspect-[2/1] w-full">
              <Image
                src={assets.heroTruck.src}
                alt={assets.heroTruck.alt}
                fill
                preload
                sizes="(max-width: 1280px) 100vw, 1240px"
                className="object-contain"
              />
            </div>
          </div>

          <div
            data-hero-card
            data-reveal=""
            className="absolute top-[2%] right-[4%] hidden origin-bottom sm:block lg:top-[0%] lg:right-[9%]"
          >
            <div data-hero-card-inner>
              <SectionCard {...hero.section} countStart={null} countDelay={1.3} />
            </div>
          </div>
        </div>
      </div>

      <LogoMarquee />
    </section>
  );
}
