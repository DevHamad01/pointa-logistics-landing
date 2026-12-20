"use client";

import { useRef, type ReactNode } from "react";
import Logo from "@/components/ui/Logo";
import { footer } from "@/lib/content";
import { gsap, useGSAP, MQ } from "@/lib/gsap";

function Badge({ children }: { children: ReactNode }) {
  return (
    <span className="grid size-12 place-items-center rounded-full text-center text-[7px] leading-tight font-semibold tracking-wide text-white/80 ring-1 ring-white/25">
      {children}
    </span>
  );
}

export default function Footer() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        gsap.fromTo(
          "[data-ft-col]",
          { autoAlpha: 0, y: 30 },
          { autoAlpha: 1, y: 0, stagger: 0.08, scrollTrigger: { trigger: ref.current, start: "top 80%", once: true } },
        );
        gsap.fromTo(
          "[data-ft-letter]",
          { yPercent: 70, autoAlpha: 0 },
          {
            yPercent: 0,
            autoAlpha: 1,
            stagger: 0.06,
            duration: 1.4,
            scrollTrigger: { trigger: "[data-ft-word]", start: "top 95%", once: true },
          },
        );
      });
    },
    { scope: ref },
  );

  return (
    <footer ref={ref} className="relative overflow-hidden bg-black text-white">
      <div className="container-x grid gap-12 pt-20 pb-10 lg:grid-cols-12 lg:pt-28">
        <div data-ft-col className="lg:col-span-4">
          <Logo tone="light" />
          <p className="mt-5 max-w-[320px] text-[13px] leading-[1.6] text-white/55">{footer.blurb}</p>
          <div className="mt-8 flex gap-3">
            <Badge>
              ★ GDPR ★
              <br />
              COMPLIANT
            </Badge>
            <Badge>
              ISO
              <br />
              27001
            </Badge>
            <Badge>
              AICPA
              <br />
              SOC 2
            </Badge>
          </div>
        </div>

        {footer.columns.map((col, i) => (
          <div
            key={col.title}
            data-ft-col
            className={i === 0 ? "lg:col-span-3 lg:col-start-6" : "lg:col-span-2"}
          >
            <p className="text-[13px] font-medium">{col.title}</p>
            <ul className="mt-5 space-y-3">
              {col.links.map((l) => (
                <li key={l}>
                  <a href="#top" className="group relative text-[12.5px] text-white/50 transition-colors hover:text-white">
                    {l}
                    <span className="absolute -bottom-0.5 left-0 h-px w-full origin-right scale-x-0 bg-brand transition-transform duration-500 group-hover:origin-left group-hover:scale-x-100" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="container-x flex flex-wrap justify-between gap-3 border-t border-white/10 py-6 text-[11.5px] text-white/40">
        <span>© 2026 Pointa. All rights reserved.</span>
        <span>Built for logistics teams everywhere.</span>
      </div>

      {/* Giant wordmark */}
      <div aria-hidden className="pointer-events-none -mt-[2vw] select-none">
        <p
          data-ft-word
          className="flex justify-center font-display text-[29vw] leading-[0.78] font-semibold tracking-[-0.07em]"
        >
          {"pointa".split("").map((ch, i) => (
            <span
              key={i}
              data-ft-letter
              className="inline-block bg-gradient-to-b from-[#3a3a3a] via-[#1c1c1c] to-black bg-clip-text text-transparent"
            >
              {ch}
            </span>
          ))}
        </p>
      </div>
    </footer>
  );
}
