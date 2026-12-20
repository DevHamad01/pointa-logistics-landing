"use client";

import { useEffect, useRef, useState } from "react";
import clsx from "clsx";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, Menu, X } from "lucide-react";
import Logo from "@/components/ui/Logo";
import Button from "@/components/ui/Button";
import { nav } from "@/lib/content";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";

export default function Navbar() {
  const ref = useRef<HTMLElement>(null);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);

  // Solid background once scrolled; hide on scroll down, show on scroll up.
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      if (Math.abs(y - last) > 6) {
        setHidden(y > last && y > 240);
        last = y;
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock scrolling while the mobile menu is open.
  useEffect(() => {
    const lenis = window.__lenis;
    if (open) {
      lenis?.stop();
      document.documentElement.style.overflow = "hidden";
    } else {
      lenis?.start();
      document.documentElement.style.overflow = "";
    }
  }, [open]);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      gsap.from("[data-nav-item]", { y: -24, autoAlpha: 0, duration: 1, stagger: 0.05, delay: 0.15 });
    },
    { scope: ref },
  );

  return (
    <header
      ref={ref}
      className={clsx(
        "fixed inset-x-0 top-0 z-50 transition-transform duration-500 ease-(--ease-expo)",
        hidden && !open ? "-translate-y-full" : "translate-y-0",
      )}
    >
      {/* Announcement bar */}
      <div
        className={clsx(
          "overflow-hidden transition-[max-height,opacity] duration-500 ease-(--ease-expo)",
          scrolled ? "max-h-0 opacity-0" : "max-h-10 opacity-100",
        )}
      >
        <a
          data-nav-item
          href={nav.announcement.href}
          className="group flex h-9 items-center justify-center gap-2 text-[11px] text-muted"
        >
          <span className="rounded-full bg-[#ffd400] px-1.5 py-[2px] text-[9px] font-bold tracking-wide text-ink uppercase">
            {nav.announcement.badge}
          </span>
          <span>{nav.announcement.text}</span>
          <span className="inline-flex items-center gap-1 font-medium text-ink">
            {nav.announcement.cta}
            <ArrowRight className="size-3 transition-transform duration-300 group-hover:translate-x-0.5" />
          </span>
        </a>
      </div>

      <div
        className={clsx(
          "border-b transition-[background-color,border-color,backdrop-filter] duration-500",
          scrolled ? "border-line/70 bg-white/80 backdrop-blur-xl" : "border-transparent bg-transparent",
        )}
      >
        <nav className="container-x flex h-[64px] items-center justify-between" aria-label="Main">
          <div data-nav-item>
            <Logo />
          </div>

          <ul className="hidden items-center gap-9 lg:flex">
            {nav.links.map((l) => (
              <li key={l.href} data-nav-item>
                <a href={l.href} className="group relative text-[13px] text-ink/80 transition-colors hover:text-ink">
                  {l.label}
                  <span className="absolute -bottom-1 left-0 h-px w-full origin-right scale-x-0 bg-brand transition-transform duration-500 ease-(--ease-expo) group-hover:origin-left group-hover:scale-x-100" />
                </a>
              </li>
            ))}
          </ul>

          <div data-nav-item className="flex items-center gap-2">
            <Button href="#contact" size="sm">
              Get Started
            </Button>
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              className="grid size-10 place-items-center rounded-full bg-card lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
            >
              {open ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </nav>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-x-0 top-0 bottom-0 -z-10 flex flex-col bg-white px-6 pt-28 pb-10 lg:hidden"
          >
            <ul className="space-y-1">
              {nav.links.map((l, i) => (
                <motion.li
                  key={l.href}
                  initial={{ y: 30, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.15 + i * 0.05, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                >
                  <a
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="flex items-center justify-between border-b border-line py-4 font-display text-[32px] font-medium tracking-[-0.03em]"
                  >
                    {l.label}
                    <ArrowRight className="size-5 text-brand" />
                  </a>
                </motion.li>
              ))}
            </ul>
            <Button href="#contact" onClick={() => setOpen(false)} className="mt-auto w-full">
              Get Started
            </Button>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
