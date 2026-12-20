"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import clsx from "clsx";
import { motion, useInView } from "motion/react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import SplitHeading from "@/components/ui/SplitHeading";
import Reveal from "@/components/ui/Reveal";
import { testimonials } from "@/lib/content";

const items = testimonials.items;
const ease = [0.16, 1, 0.3, 1] as const;

function useIsDesktop() {
  return useSyncExternalStore(
    (cb) => {
      const mq = window.matchMedia("(min-width: 1024px)");
      mq.addEventListener("change", cb);
      return () => mq.removeEventListener("change", cb);
    },
    () => window.matchMedia("(min-width: 1024px)").matches,
    () => true,
  );
}

export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const wrap = useRef<HTMLDivElement>(null);
  const inView = useInView(wrap, { amount: 0.4 });
  const desktop = useIsDesktop();
  const slideW = desktop ? 72 : 100;

  const go = (i: number) => setIndex((i + items.length) % items.length);

  // Autoplay while visible and not hovered.
  useEffect(() => {
    if (!inView || paused) return;
    const id = setTimeout(() => setIndex((i) => (i + 1) % items.length), 7000);
    return () => clearTimeout(id);
  }, [index, inView, paused]);

  return (
    <section id="testimonials" className="overflow-hidden bg-white pb-24 lg:pb-36">
      <div className="container-x">
        <div className="mx-auto max-w-[620px] text-center">
          <Reveal y={12} className="eyebrow">
            {testimonials.eyebrow}
          </Reveal>
          <SplitHeading className="h-display mx-auto mt-5 max-w-[420px] text-[clamp(32px,3.6vw,52px)] leading-[1.04]">
            Logistics teams,
            <br />
            in their words.
          </SplitHeading>
          <Reveal delay={0.15} className="mx-auto mt-5 max-w-[440px] text-[14px] leading-[1.55] text-muted">
            {testimonials.sub}
          </Reveal>
        </div>

        <Reveal y={60} className="mt-14 lg:mt-20">
          <div
            ref={wrap}
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            className="relative"
            aria-roledescription="carousel"
            aria-label="Customer testimonials"
          >
            <motion.ul
              className="flex"
              animate={{ x: `${(100 - slideW) / 2 - index * slideW}%` }}
              transition={{ duration: 1, ease }}
            >
              {items.map((t, i) => {
                const active = i === index;
                return (
                  <motion.li
                    key={t.name}
                    className="shrink-0 px-2 lg:px-3"
                    style={{ width: `${slideW}%` }}
                    animate={{ opacity: active ? 1 : 0.25, scale: active ? 1 : 0.94 }}
                    transition={{ duration: 0.9, ease }}
                    aria-hidden={!active}
                    onClick={() => !active && go(i)}
                  >
                    <div className={clsx("grid gap-3 md:grid-cols-[1fr_2fr]", !active && "cursor-pointer")}>
                      <div className="relative h-[300px] overflow-hidden rounded-[20px] bg-card md:h-[360px]">
                        <Image
                          src={t.image.src}
                          alt={t.image.alt}
                          fill
                          sizes="(max-width: 768px) 100vw, 340px"
                          className="object-cover"
                        />
                      </div>
                      <figure className="bg-quote flex min-h-[300px] flex-col rounded-[20px] p-7 text-white md:h-[360px] md:p-9">
                        <span className="font-display text-[22px] font-semibold tracking-[-0.04em] text-white/90">
                          {t.company}
                        </span>
                        <blockquote className="mt-auto max-w-[520px] text-[clamp(17px,1.6vw,22px)] leading-[1.4] tracking-[-0.01em]">
                          {active ? (
                            <motion.span
                              key={index}
                              initial="hidden"
                              animate="show"
                              variants={{ show: { transition: { staggerChildren: 0.025, delayChildren: 0.25 } } }}
                            >
                              {`“${t.quote}”`.split(" ").map((w, wi) => (
                                <motion.span
                                  key={wi}
                                  className="inline-block"
                                  variants={{
                                    hidden: { opacity: 0, y: 10, filter: "blur(4px)" },
                                    show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.6, ease } },
                                  }}
                                >
                                  {w}&nbsp;
                                </motion.span>
                              ))}
                            </motion.span>
                          ) : (
                            `“${t.quote}”`
                          )}
                        </blockquote>
                        <figcaption className="mt-8 border-t border-white/10 pt-5">
                          <p className="text-[14px] font-medium">{t.name}</p>
                          <p className="mt-0.5 text-[12px] text-white/50">{t.role}</p>
                        </figcaption>
                      </figure>
                    </div>
                  </motion.li>
                );
              })}
            </motion.ul>
          </div>

          <div className="mt-10 flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => go(index - 1)}
              aria-label="Previous testimonial"
              className="grid size-11 place-items-center rounded-full text-ink ring-1 ring-line transition hover:bg-ink hover:text-white"
            >
              <ArrowLeft className="size-4" />
            </button>
            <div className="flex gap-1.5 px-2">
              {items.map((t, i) => (
                <button
                  key={t.name}
                  type="button"
                  onClick={() => go(i)}
                  aria-label={`Show testimonial ${i + 1}`}
                  className={clsx(
                    "h-1.5 rounded-full transition-all duration-500",
                    i === index ? "w-6 bg-brand" : "w-1.5 bg-line hover:bg-faint",
                  )}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={() => go(index + 1)}
              aria-label="Next testimonial"
              className="grid size-11 place-items-center rounded-full bg-brand text-white transition hover:scale-110"
            >
              <ArrowRight className="size-4" />
            </button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
