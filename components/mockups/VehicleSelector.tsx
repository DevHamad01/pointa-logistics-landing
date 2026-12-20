"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useInView } from "motion/react";
import { Box, Weight } from "lucide-react";
import { vehicles } from "@/lib/content";
import { assets } from "@/lib/assets";

const pool = vehicles.slice(1, 6);

/** Feature card 1: a vehicle carousel that cycles while visible. */
export default function VehicleSelector() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.5 });
  const [active, setActive] = useState(2);

  useEffect(() => {
    if (!inView) return;
    const id = setInterval(() => setActive((a) => (a + 1) % pool.length), 2400);
    return () => clearInterval(id);
  }, [inView]);

  return (
    <div ref={ref} className="relative h-full w-full overflow-hidden">
      {pool.map((v, i) => {
        let offset = i - active;
        if (offset > pool.length / 2) offset -= pool.length;
        if (offset < -pool.length / 2) offset += pool.length;
        const isActive = offset === 0;
        return (
          <motion.div
            key={v.name}
            className="absolute top-1/2 w-[46%]"
            style={{ x: "-50%", y: "-50%" }}
            initial={false}
            animate={{
              left: `${50 + offset * 44}%`,
              scale: isActive ? 1 : 0.86,
              opacity: Math.abs(offset) > 1 ? 0 : isActive ? 1 : 0.45,
              zIndex: isActive ? 2 : 1,
            }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="rounded-[14px] bg-white p-2.5 shadow-[0_10px_30px_-12px_rgb(0_0_0/0.25)]">
              <div className="flex items-start justify-between">
                <span className="text-[9px] font-medium text-ink">{v.name}</span>
                <span className={`grid size-3 place-items-center rounded-full ring-1 ${isActive ? "ring-brand" : "ring-line"}`}>
                  <span className={`size-1.5 rounded-full ${isActive ? "bg-brand" : "bg-transparent"}`} />
                </span>
              </div>
              <div className="relative mx-auto mt-1 aspect-square w-[78%]">
                <Image src={assets.truckFront.src} alt="" fill sizes="120px" className="object-contain" />
              </div>
              <div className="mt-1 space-y-0.5 text-[7.5px] text-muted">
                <p className="flex items-center gap-1">
                  <Box className="size-2.5" /> {v.dims}
                </p>
                <p className="flex items-center gap-1">
                  <Weight className="size-2.5" /> {v.weight}
                </p>
              </div>
            </div>
            <motion.div
              className="mx-auto mt-2 h-[2px] rounded-full bg-brand"
              animate={{ width: isActive ? "40%" : "0%" }}
              transition={{ duration: 0.6 }}
            />
          </motion.div>
        );
      })}
    </div>
  );
}
