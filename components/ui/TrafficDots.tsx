import clsx from "clsx";

/** Status lights shown in the corner of UI cards. */
export default function TrafficDots({ className, vertical = true }: { className?: string; vertical?: boolean }) {
  return (
    <span aria-hidden className={clsx("flex gap-[3px]", vertical ? "flex-col" : "flex-row", className)}>
      <span className="size-[6px] rounded-full bg-bad" />
      <span className="size-[6px] rounded-full bg-warn" />
      <span className="size-[6px] rounded-full bg-ok" />
    </span>
  );
}
