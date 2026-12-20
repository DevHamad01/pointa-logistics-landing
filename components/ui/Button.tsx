import clsx from "clsx";
import type { ComponentProps } from "react";

type Variant = "dark" | "light" | "outline";
type Size = "sm" | "md";

const variants: Record<Variant, string> = {
  dark: "bg-ink text-white hover:bg-brand",
  light: "bg-white text-ink hover:bg-ink hover:text-white",
  outline: "bg-white text-ink ring-1 ring-inset ring-line hover:ring-ink",
};

const sizes: Record<Size, string> = {
  sm: "h-9 px-4 text-[13px]",
  md: "h-11 px-6 text-[14px]",
};

type Props = ComponentProps<"a"> & { variant?: Variant; size?: Size };

/** Pill link-button with a vertical text roll on hover. */
export default function Button({ variant = "dark", size = "md", className, children, ...rest }: Props) {
  return (
    <a
      {...rest}
      className={clsx(
        "group relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full font-medium whitespace-nowrap",
        "transition-[background-color,color,box-shadow] duration-300 ease-(--ease-expo)",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand",
        variants[variant],
        sizes[size],
        className,
      )}
    >
      <span className="relative block overflow-hidden">
        <span className="block transition-transform duration-500 ease-(--ease-expo) group-hover:-translate-y-full">
          {children}
        </span>
        <span
          aria-hidden
          className="absolute inset-0 block translate-y-full transition-transform duration-500 ease-(--ease-expo) group-hover:translate-y-0"
        >
          {children}
        </span>
      </span>
    </a>
  );
}
