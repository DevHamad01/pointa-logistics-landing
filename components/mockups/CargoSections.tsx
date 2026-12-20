"use client";

import { useRef } from "react";
import { motion, useInView } from "motion/react";
import { ChevronsLeftRight } from "lucide-react";

/** Feature card 2: top view of a trailer with the active cargo section highlighted. */
export default function CargoSections() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.5, once: true });

  return (
    <div ref={ref} className="relative flex h-full w-full items-center justify-center px-3 text-[8px] text-muted">
      <div className="relative w-full max-w-[290px]">
        {/* Overall length */}
        <div className="mb-1.5 flex items-center gap-1">
          <span className="h-px flex-1 bg-faint/60" />
          <span>7.4 m</span>
          <span className="h-px flex-1 bg-faint/60" />
        </div>
        <div className="mb-2 ml-[16%] flex items-center gap-1">
          <span className="h-px flex-1 bg-faint/60" />
          <span>6.9 m</span>
          <span className="h-px flex-1 bg-faint/60" />
        </div>

        <div className="relative flex items-center">
          {/* Trailer body */}
          <div className="relative h-[86px] flex-1 rounded-[8px] border border-ink/25 bg-white">
            {/* Kingpin / front */}
            <div className="absolute inset-y-[10px] left-[3%] w-[11%] rounded-[4px] border border-dashed border-ink/25" />
            {/* Section grid */}
            <div className="absolute inset-y-[6px] right-[3%] left-[16%] grid grid-cols-4 gap-[3px]">
              {[0, 1, 2, 3].map((i) => (
                <div key={i} className="rounded-[3px] border border-dashed border-ink/15" />
              ))}
            </div>
            {/* Active section */}
            <motion.div
              className="absolute inset-y-[6px] rounded-[4px] bg-brand"
              initial={{ left: "16%", width: "0%" }}
              animate={inView ? { left: ["16%", "16%", "38%"], width: ["0%", "20%", "20%"] } : {}}
              transition={{ duration: 2.2, times: [0, 0.45, 1], ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="absolute inset-0 rounded-[4px] bg-[repeating-linear-gradient(90deg,transparent_0_7px,rgb(255_255_255/0.3)_7px_8px)]" />
              <span className="absolute top-1/2 left-1/2 grid size-4 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white text-ink shadow">
                <ChevronsLeftRight className="size-2.5" />
              </span>
            </motion.div>
          </div>
          {/* Width */}
          <div className="ml-1.5 flex h-[86px] flex-col items-center gap-1">
            <span className="w-px flex-1 bg-faint/60" />
            <span className="[writing-mode:vertical-rl]">2.3 m</span>
            <span className="w-px flex-1 bg-faint/60" />
          </div>
        </div>

        {/* Axles + pressure */}
        <div className="relative mt-2 flex h-5 items-center">
          <span className="rounded-full bg-bad/10 px-1.5 py-[1px] font-medium text-bad">1.8 bar</span>
          {[
            { x: "48%", v: "3.1" },
            { x: "68%", v: "2.4" },
            { x: "84%", v: "3.1" },
          ].map((a) => (
            <span key={a.x} className="absolute flex -translate-x-1/2 flex-col items-center" style={{ left: a.x }}>
              <span className="grid size-3 place-items-center rounded-full border border-ink/40 bg-white">
                <span className="size-1 rounded-full bg-ink/60" />
              </span>
              <span className="mt-0.5 text-warn">{a.v}</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
