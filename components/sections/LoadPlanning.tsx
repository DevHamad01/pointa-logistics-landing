"use client";

import { useRef } from "react";
import Image from "next/image";
import SectionCard from "@/components/ui/SectionCard";
import { loadPlanning } from "@/lib/content";
import { assets } from "@/lib/assets";
import { gsap, SplitText, useGSAP, MQ } from "@/lib/gsap";

export default function LoadPlanning() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      // Desktop: pin the panel and play the crane lowering the container.
      mm.add(MQ.desktop, () => {
        const split = SplitText.create("[data-lp-title]", { type: "lines", mask: "lines", linesClass: "split-line" });
        gsap.set(["[data-lp-title]", "[data-lp-copy]"], { autoAlpha: 1 });

        const tl = gsap.timeline({
          defaults: { ease: "power3.out" },
          scrollTrigger: {
            trigger: ref.current,
            start: "top top",
            end: "+=140%",
            pin: true,
            scrub: 1,
            anticipatePin: 1,
          },
        });

        tl.fromTo("[data-lp-crane]", { yPercent: -75, rotate: -5 }, { yPercent: 0, rotate: 0, duration: 1.4 }, 0)
          .to("[data-lp-crane]", { rotate: 1.6, duration: 0.3, ease: "sine.inOut" }, 1.4)
          .to("[data-lp-crane]", { rotate: 0, duration: 0.35, ease: "sine.inOut" }, 1.7)
          .fromTo(split.lines, { yPercent: 105 }, { yPercent: 0, stagger: 0.08, duration: 0.6 }, 0.25)
          .fromTo("[data-lp-eyebrow]", { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, duration: 0.4 }, 0.2)
          .fromTo("[data-lp-body]", { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 0.5 }, 0.55)
          .fromTo("[data-lp-bullet]", { autoAlpha: 0, x: -24 }, { autoAlpha: 1, x: 0, stagger: 0.12, duration: 0.5 }, 0.75)
          .fromTo(
            "[data-lp-card='0']",
            { autoAlpha: 0, scale: 0.7, x: -60, rotate: -6 },
            { autoAlpha: 1, scale: 1, x: 0, rotate: 0, duration: 0.6, ease: "back.out(1.4)" },
            1.25,
          )
          .fromTo(
            "[data-lp-card='1']",
            { autoAlpha: 0, scale: 0.7, x: 60, rotate: 6 },
            { autoAlpha: 1, scale: 1, x: 0, rotate: 0, duration: 0.6, ease: "back.out(1.4)" },
            1.45,
          )
          .to({}, { duration: 0.4 });

        return () => split.revert();
      });

      // Smaller screens: simple reveals, no pin.
      mm.add(MQ.mobile, () => {
        gsap.set(["[data-lp-title]", "[data-lp-copy]"], { autoAlpha: 1 });
        gsap.fromTo(
          "[data-lp-crane]",
          { yPercent: -30 },
          { yPercent: 0, ease: "none", scrollTrigger: { trigger: ref.current, start: "top bottom", end: "center center", scrub: 1 } },
        );
        gsap.fromTo(
          ["[data-lp-eyebrow]", "[data-lp-title]", "[data-lp-body]", "[data-lp-bullet]", "[data-lp-card]"],
          { autoAlpha: 0, y: 30 },
          { autoAlpha: 1, y: 0, stagger: 0.08, scrollTrigger: { trigger: "[data-lp-copy]", start: "top 85%", once: true } },
        );
      });

      mm.add(MQ.reduce, () => {
        gsap.set(["[data-lp-title]", "[data-lp-copy]"], { autoAlpha: 1 });
      });
    },
    { scope: ref },
  );

  return (
    <section
      id="load-planning"
      ref={ref}
      className="bg-dark-stripes relative overflow-hidden text-white lg:h-screen lg:min-h-[760px]"
    >
      <div className="container-x relative grid h-full gap-10 py-20 lg:grid-cols-12 lg:py-0">
        {/* Copy */}
        <div data-lp-copy data-reveal="" className="relative z-10 flex flex-col justify-end lg:col-span-5 lg:pb-[9vh]">
          <p data-lp-eyebrow className="eyebrow">
            {loadPlanning.eyebrow}
          </p>
          <h2
            data-lp-title
            className="h-display mt-5 max-w-[460px] text-[clamp(32px,3.4vw,50px)] leading-[1.04]"
          >
            {loadPlanning.title}
          </h2>
          <p data-lp-body className="mt-5 max-w-[400px] text-[14px] leading-[1.55] text-white/60">
            {loadPlanning.body}
          </p>
          <ul className="mt-8 space-y-3.5 border-t border-white/10 pt-7">
            {loadPlanning.bullets.map((b) => (
              <li key={b} data-lp-bullet className="flex items-center gap-3 text-[13.5px] text-white/85">
                <span className="size-[7px] shrink-0 bg-brand" />
                {b}
              </li>
            ))}
          </ul>
        </div>

        {/* Crane + container */}
        <div className="relative min-h-[420px] lg:col-span-7 lg:min-h-0">
          <div data-lp-crane className="absolute inset-x-0 top-0 bottom-0 origin-top lg:-top-[4vh] lg:bottom-[2vh]">
            <Image
              src={assets.containerWireframe.src}
              alt={assets.containerWireframe.alt}
              fill
              sizes="(max-width: 1024px) 100vw, 60vw"
              className="object-contain object-top"
            />
          </div>

          <div data-lp-card="0" className="absolute top-[48%] left-0 z-10 hidden sm:block lg:-left-[6%]">
            <SectionCard {...loadPlanning.cards[0]} />
          </div>
          <div data-lp-card="1" className="absolute top-[8%] right-0 z-10 hidden sm:block lg:right-[2%]">
            <SectionCard {...loadPlanning.cards[1]} />
          </div>
        </div>
      </div>
    </section>
  );
}
