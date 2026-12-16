"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { nav, studio } from "@/lib/content";
import { ActionButton } from "./Magnetic";

const EASE = [0.16, 1, 0.3, 1] as const;

export default function Nav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const still = useReducedMotion();

  // Hide on scroll down, show on scroll up — the nav gets out of the way of
  // the work and comes back the moment you look for it.
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setHidden(y > 140 && y > last);
      setScrolled(y > 24);
      last = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <motion.header
        /* The header owns a stacking context, so a child's z-index cannot
           escape it: lift the whole header above the overlay while open,
           otherwise the close button is buried and the menu has no exit. */
        className={`fixed inset-x-0 top-0 transition-colors duration-500 ${
          open ? "z-[95]" : "z-[80]"
        } ${scrolled && !open ? "border-b hairline bg-ink/85 backdrop-blur-md" : ""}`}
        animate={{ y: hidden && !open ? "-105%" : "0%" }}
        transition={{ duration: 0.5, ease: EASE }}
      >
        <div className="shell flex items-center justify-between py-5 md:py-7">
          <Link
            href="/"
            className="logotype text-[1.75rem] leading-none"
            aria-label={`${studio.name} — home`}
          >
            {studio.logo}
          </Link>

          <nav className="hidden items-center gap-9 md:flex" aria-label="Primary">
            {nav.map((item) => {
              const active = pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className="group relative block overflow-hidden py-1 text-[0.9rem]"
                >
                  <span className="block transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] group-hover:-translate-y-full">
                    {item.label}
                  </span>
                  <span
                    aria-hidden
                    className="absolute inset-0 block translate-y-full transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] group-hover:translate-y-0"
                  >
                    {item.label}
                  </span>
                  {active ? (
                    <span className="absolute inset-x-0 bottom-0 h-px bg-current" />
                  ) : null}
                </Link>
              );
            })}
            <ActionButton label="Start a project" href="/contact" />
          </nav>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="relative z-[95] flex h-10 w-10 flex-col items-end justify-center gap-[6px] md:hidden"
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
          >
            <motion.span
              className="block h-px bg-ink"
              animate={{ width: open ? 22 : 26, rotate: open ? 45 : 0, y: open ? 3.5 : 0 }}
              transition={{ duration: 0.35, ease: EASE }}
            />
            <motion.span
              className="block h-px bg-ink"
              animate={{ width: open ? 22 : 18, rotate: open ? -45 : 0, y: open ? -3.5 : 0 }}
              transition={{ duration: 0.35, ease: EASE }}
            />
          </button>
        </div>
      </motion.header>

      <AnimatePresence>
        {open ? (
          <motion.div
            className="fixed inset-0 z-[85] flex flex-col justify-between bg-ink px-[clamp(1.25rem,5vw,4.5rem)] pb-10 pt-28 md:hidden"
            initial={still ? false : { clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.6, ease: EASE }}
          >
            <nav className="flex flex-col gap-2" aria-label="Mobile">
              {nav.map((item, i) => (
                <motion.div
                  key={item.href}
                  initial={still ? false : { y: 40, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.6, delay: 0.12 + i * 0.07, ease: EASE }}
                >
                  <Link href={item.href} className="display block py-2 text-[14vw] leading-[0.95]">
                    {item.label}
                  </Link>
                </motion.div>
              ))}
            </nav>
            <div className="space-y-4">
              <div className="spectrum-rule" />
              <a href={`mailto:${studio.email}`} className="block text-[0.95rem] text-bone-dim">
                {studio.email}
              </a>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
