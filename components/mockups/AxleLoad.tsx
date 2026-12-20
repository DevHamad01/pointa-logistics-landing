"use client";

import { useRef } from "react";
import clsx from "clsx";
import { motion, useInView } from "motion/react";

const axles = [
  { id: "Axle X-01", left: 26, right: 74 },
  { id: "Axle Y-01", left: 49, right: 51 },
];

function Wheelset({ left, right, run, delay }: { left: number; right: number; run: boolean; delay: number }) {
  const balanced = Math.abs(left - right) <= 10;
  return (
    <div className="flex items-center gap-2">
      <div className="relative h-[46px] w-[64px]">
        {/* axle */}
        <span className="absolute top-1/2 right-2 left-2 h-[2px] -translate-y-1/2 bg-ink/40" />
        <span className="absolute top-1/2 left-1/2 size-[14px] -translate-x-1/2 -translate-y-1/2 rounded-[3px] border border-ink/30 bg-white" />
        {/* wheels */}
        {[0, 1].map((side) => (
          <span
            key={side}
            className={clsx(
              "absolute top-1/2 h-[30px] w-[12px] -translate-y-1/2 rounded-[3px] border border-ink/40 bg-card",
              side ? "right-0" : "left-0",
            )}
          />
        ))}
      </div>
      <div className="w-[58px] space-y-1.5 text-[7.5px] text-muted">
        {[left, right].map((v, i) => (
          <div key={i}>
            <div className="flex justify-between">
              <span>{i ? "R" : "L"}</span>
              <span className="text-ink">{v}%</span>
            </div>
            <div className="mt-0.5 h-[3px] overflow-hidden rounded-full bg-line">
              <motion.div
                className={clsx("h-full rounded-full", balanced ? "bg-ok" : v > 60 ? "bg-bad" : "bg-warn")}
                initial={{ width: 0 }}
                animate={run ? { width: `${v}%` } : {}}
                transition={{ duration: 1.4, delay: delay + i * 0.1, ease: [0.16, 1, 0.3, 1] }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/** Feature card 3: tabs and two axles with left/right load bars. */
export default function AxleLoad() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.5, once: true });

  return (
    <div ref={ref} className="flex h-full w-full flex-col items-center justify-center gap-4 px-3">
      <div className="flex items-center gap-1 rounded-full bg-card p-[3px] text-[8px]">
        {["Double Trailer", "Axle Load", "Wheel Arches"].map((t) => (
          <span
            key={t}
            className={clsx("rounded-full px-2.5 py-1", t === "Axle Load" ? "bg-ink text-white" : "text-muted")}
          >
            {t}
          </span>
        ))}
      </div>
      <div className="flex w-full items-start justify-center gap-4">
        {axles.map((a, i) => (
          <div key={a.id} className="flex flex-col items-center gap-1.5">
            <span className="text-[8px] text-muted">{a.id}</span>
            <Wheelset left={a.left} right={a.right} run={inView} delay={i * 0.25} />
          </div>
        ))}
      </div>
    </div>
  );
}
