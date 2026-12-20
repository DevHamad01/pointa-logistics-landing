"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import clsx from "clsx";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import SplitHeading from "@/components/ui/SplitHeading";
import { useCases } from "@/lib/content";
import { gsap, ScrollTrigger, useGSAP, MQ } from "@/lib/gsap";

const count = useCases.items.length;

export default function UseCases() {
  const ref = useRef<HTMLElement>(null);
  const stRef = useRef<ScrollTrigger | null>(null);
  const [active, setActive] = useState(0);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      // Desktop: pin the section and let scroll progress pick the expanded card.
      mm.add(MQ.desktop, () => {
        let last = -1;
        stRef.current = ScrollTrigger.create({
          trigger: ref.current,
          start: "top top",
          end: `+=${count * 70}%`,
          pin: true,
          anticipatePin: 1,
          onUpdate: (self) => {
            const i = Math.min(count - 1, Math.floor(self.progress * count));
            if (i !== last) {
              last = i;
              setActive(i);
            }
          },
        });
        return () => {
          stRef.current = null;
        };
      });

      mm.add(MQ.motion, () => {
        gsap.fromTo(
          "[data-uc-card]",
          { autoAlpha: 0, y: 80 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 1.3,
            stagger: 0.12,
            scrollTrigger: { trigger: "[data-uc-row]", start: "top 85%", once: true },
          },
        );
        gsap.utils.toArray<HTMLElement>("[data-uc-img]").forEach((img) => {
          gsap.fromTo(
            img,
            { clipPath: "inset(100% 0% 0% 0%)" },
            {
              clipPath: "inset(0% 0% 0% 0%)",
              duration: 1.5,
              ease: "expo.inOut",
              scrollTrigger: { trigger: "[data-uc-row]", start: "top 80%", once: true },
            },
          );
        });
      });
    },
    { scope: ref },
  );

  const go = (i: number) => {
    const next = (i + count) % count;
    const st = stRef.current;
    if (st) {
      // While pinned, move the scroll position so scroll and state stay in sync.
      const y = st.start + (st.end - st.start) * ((next + 0.5) / count);
      if (window.__lenis) window.__lenis.scrollTo(y, { duration: 1.2 });
      else window.scrollTo({ top: y, behavior: "smooth" });
    } else {
      setActive(next);
    }
  };

  return (
    <section id="solutions" ref={ref} className="bg-dark-stripes relative overflow-hidden text-white lg:h-screen lg:min-h-[720px]">
      <div className="container-x flex h-full flex-col py-20 lg:py-[9vh]">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SplitHeading className="h-display text-[clamp(36px,4.2vw,60px)] leading-none">{useCases.title}</SplitHeading>

          <div className="flex items-center gap-4">
            <span className="text-[12px] text-white/50 tabular-nums">
              <span className="text-white">0{active + 1}</span> / 0{count}
            </span>
            <button
              type="button"
              onClick={() => go(active - 1)}
              aria-label="Previous use case"
              className="grid size-10 place-items-center rounded-full text-white/70 ring-1 ring-white/15 transition hover:bg-white hover:text-ink"
            >
              <ArrowLeft className="size-4" />
            </button>
            <button
              type="button"
              onClick={() => go(active + 1)}
              aria-label="Next use case"
              className="grid size-10 place-items-center rounded-full bg-brand text-white transition hover:scale-110"
            >
              <ArrowRight className="size-4" />
            </button>
          </div>
        </div>

        <div
          data-uc-row
          className="no-scrollbar -mx-5 mt-12 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 lg:mx-0 lg:mt-auto lg:items-end lg:gap-5 lg:overflow-visible lg:px-0"
        >
          {useCases.items.map((item, i) => {
            const isActive = i === active;
            return (
              <article
                key={item.label}
                data-uc-card
                onMouseEnter={() => !stRef.current && setActive(i)}
                className={clsx(
                  "flex w-[82vw] shrink-0 snap-start flex-col sm:w-[60vw] lg:w-auto lg:min-w-0 lg:shrink lg:basis-0",
                  "transition-[flex-grow] duration-[900ms] ease-(--ease-expo)",
                  isActive ? "lg:grow-[1.9]" : "lg:grow",
                )}
              >
                <p
                  className={clsx(
                    "eyebrow transition-opacity duration-500",
                    isActive ? "opacity-100" : "opacity-50",
                  )}
                >
                  {item.label}
                </p>
                <p
                  className={clsx(
                    "mt-4 max-w-[440px] leading-[1.35] tracking-[-0.01em] transition-all duration-700 ease-(--ease-expo)",
                    isActive ? "text-[17px] text-white lg:text-[21px]" : "text-[15px] text-white/50 lg:text-[13px]",
                  )}
                >
                  {item.body}
                </p>
                <a
                  href="#faq"
                  className="group mt-4 inline-flex w-fit items-center gap-1 text-[12px] text-white/70 underline decoration-white/30 underline-offset-4 transition hover:text-white"
                >
                  Read more
                  <ArrowUpRight className="size-3 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
                <div
                  data-uc-img
                  className={clsx(
                    "relative mt-6 overflow-hidden rounded-[18px] bg-panel-2 transition-[height] duration-[900ms] ease-(--ease-expo)",
                    isActive ? "h-[340px] lg:h-[46vh]" : "h-[340px] lg:h-[32vh]",
                  )}
                >
                  <Image
                    src={item.image.src}
                    alt={item.image.alt}
                    fill
                    sizes="(max-width: 1024px) 82vw, 45vw"
                    className={clsx(
                      "object-cover transition-transform duration-[1400ms] ease-(--ease-expo)",
                      isActive ? "scale-100" : "scale-110",
                    )}
                  />
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
