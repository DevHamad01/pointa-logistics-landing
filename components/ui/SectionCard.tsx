import clsx from "clsx";
import { ArrowUpRight } from "lucide-react";
import Counter from "./Counter";

type Props = {
  label: string;
  percent: number;
  weight: string;
  pressure: string;
  height: string;
  className?: string;
  /** Pass null to count up on mount instead of on scroll. */
  countStart?: string | null;
  countDelay?: number;
};

/** Small white "section load" card that floats over trucks and containers. */
export default function SectionCard({ label, percent, weight, pressure, height, className, countStart, countDelay }: Props) {
  const fill = Math.min(100, percent);
  return (
    <div
      className={clsx(
        "w-[248px] rounded-[18px] bg-white p-3 text-ink shadow-[0_24px_60px_-18px_rgb(0_0_0/0.35)] ring-1 ring-black/5",
        className,
      )}
    >
      {/* Trailer top view with the loaded section filled in */}
      <div className="relative h-[64px] overflow-hidden rounded-[10px] bg-card">
        <div className="absolute inset-x-3 top-1/2 h-[30px] -translate-y-1/2 rounded-[6px] border border-ink/15 bg-white">
          <div className="absolute inset-y-[3px] left-[34%] w-[30%] rounded-[3px] bg-brand/90">
            <div className="absolute inset-0 bg-[repeating-linear-gradient(90deg,transparent_0_6px,rgb(255_255_255/0.35)_6px_7px)]" />
          </div>
          <div className="absolute inset-y-[3px] left-[3px] w-[18%] rounded-[3px] border border-dashed border-ink/20" />
          <div className="absolute inset-y-[3px] right-[3px] w-[30%] rounded-[3px] border border-dashed border-ink/20" />
        </div>
        {[16, 24, 72, 80].map((x) => (
          <span key={x} className="absolute top-[9px] h-[5px] w-[10px] rounded-sm bg-ink/70" style={{ left: `${x}%` }} />
        ))}
        {[16, 24, 72, 80].map((x) => (
          <span key={`b${x}`} className="absolute bottom-[9px] h-[5px] w-[10px] rounded-sm bg-ink/70" style={{ left: `${x}%` }} />
        ))}
      </div>

      <div className="mt-3 flex items-end justify-between gap-2 px-1">
        <div>
          <p className="text-[10px] text-faint">{label}</p>
          <p className="mt-1 flex items-start font-display text-[34px] leading-none font-medium tracking-[-0.04em]">
            <Counter value={percent} start={countStart === undefined ? "top 95%" : countStart} delay={countDelay} duration={1.8} />
            <span className="mt-1 text-[12px] text-faint">%</span>
          </p>
          <p className="mt-1 text-[10px] text-faint">Loaded space</p>
        </div>
        <dl className="space-y-1 text-right text-[10px] leading-tight">
          <div>
            <dt className="sr-only">Weight</dt>
            <dd>
              <span className="font-semibold">{weight}</span> <span className="text-faint">kg</span>
            </dd>
          </div>
          <div>
            <dt className="sr-only">Tyre pressure</dt>
            <dd>
              <span className="font-semibold">{pressure}</span> <span className="text-faint">PSI</span>
            </dd>
          </div>
          <div>
            <dt className="sr-only">Load height</dt>
            <dd className="inline-flex items-center gap-0.5">
              <span className="font-semibold">{height}</span> <span className="text-faint">cm</span>
              <ArrowUpRight className="size-3 text-brand" />
            </dd>
          </div>
        </dl>
      </div>
      <div className="mx-1 mt-2 h-[3px] overflow-hidden rounded-full bg-card">
        <div className="h-full rounded-full bg-gradient-to-r from-warn to-brand" style={{ width: `${fill}%` }} />
      </div>
    </div>
  );
}
