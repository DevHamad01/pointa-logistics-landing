"use client";

import { useRef, useState } from "react";
import clsx from "clsx";
import { AnimatePresence, motion } from "motion/react";
import { Minus, Plus } from "lucide-react";
import SplitHeading from "@/components/ui/SplitHeading";
import Reveal from "@/components/ui/Reveal";
import Blueprint from "@/components/mockups/Blueprint";
import { LogoMark } from "@/components/ui/Logo";
import { faq } from "@/lib/content";
import { gsap, useGSAP, MQ } from "@/lib/gsap";

export default function Faq() {
  const ref = useRef<HTMLElement>(null);
  const [open, setOpen] = useState<number | null>(0);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        // Blueprint lines draw themselves as the section scrolls by.
        gsap.fromTo(
          "[data-bp]",
          { strokeDasharray: 1, strokeDashoffset: 1 },
          {
            strokeDashoffset: 0,
            ease: "none",
            stagger: { each: 0.01, from: "start" },
            scrollTrigger: { trigger: "[data-bp-wrap]", start: "top 85%", end: "bottom 45%", scrub: 1 },
          },
        );
        gsap.fromTo(
          "[data-bp-text]",
          { autoAlpha: 0 },
          { autoAlpha: 1, scrollTrigger: { trigger: "[data-bp-wrap]", start: "center 60%", once: true } },
        );
      });
    },
    { scope: ref },
  );

  return (
    <section id="faq" ref={ref} className="relative overflow-hidden bg-white py-24 lg:py-36">
      <div className="container-x grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <SplitHeading className="h-display text-[clamp(34px,3.8vw,54px)] leading-[1.02]">
            Questions?
            <br />
            We&apos;ve Got <span className="text-brand">Answers</span>
          </SplitHeading>
          <div data-bp-wrap className="mt-12 -ml-4 max-w-[560px] text-ink/25 lg:mt-20">
            <Blueprint className="w-full" />
          </div>
        </div>

        <Reveal as="ul" stagger={0.07} y={24} className="space-y-2.5 lg:col-span-6 lg:col-start-7">
          {faq.items.map((item, i) => {
            const isOpen = open === i;
            return (
              <li key={item.q}>
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-${i}`}
                  className={clsx(
                    "flex w-full items-center justify-between gap-6 rounded-[14px] px-5 py-[18px] text-left text-[14.5px] font-medium tracking-[-0.01em] transition-colors duration-300",
                    isOpen ? "bg-card text-ink" : "bg-card/70 text-ink/85 hover:bg-card",
                  )}
                >
                  {item.q}
                  <span className="relative grid size-5 shrink-0 place-items-center">
                    <motion.span
                      animate={{ rotate: isOpen ? 180 : 0 }}
                      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                      className="grid place-items-center"
                    >
                      {isOpen ? <Minus className="size-4" /> : <Plus className="size-4" />}
                    </motion.span>
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`faq-${i}`}
                      key="answer"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="relative mt-2.5 rounded-[14px] bg-brand-soft px-5 py-5 pr-16 text-[13.5px] leading-[1.6] text-ink/75">
                        {item.a}
                        <span className="absolute top-4 right-4 grid size-8 place-items-center rounded-[9px] bg-brand">
                          <LogoMark className="size-4 text-white" />
                        </span>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}
