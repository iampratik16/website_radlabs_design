"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { faq } from "@/lib/content";
import { RevealLines, SpectrumRule } from "./Reveal";

const EASE = [0.16, 1, 0.3, 1] as const;

/** Disclosure, not decoration: the motion shows what opened. */
export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  const still = useReducedMotion();

  return (
    <section className="py-[clamp(3rem,10vh,7rem)]">
      <div className="shell">
        <RevealLines
          as="h2"
          lines={["Questions we get asked."]}
          className="display text-[clamp(2rem,5.5vw,4.4rem)]"
        />
        <SpectrumRule className="mt-[clamp(1.75rem,4vh,2.5rem)]" />

        <dl className="mt-2">
          {faq.map((item, i) => {
            const isOpen = open === i;
            return (
              <div key={item.q} className="border-b hairline">
                <dt>
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    className="group flex w-full items-center justify-between gap-6 py-6 text-left"
                  >
                    <span className="text-[clamp(1.05rem,2vw,1.5rem)] leading-snug transition-colors duration-300 group-hover:text-violet">
                      {item.q}
                    </span>
                    <motion.span
                      aria-hidden
                      className="relative block h-4 w-4 shrink-0"
                      animate={{ rotate: isOpen ? 45 : 0 }}
                      transition={{ duration: 0.4, ease: EASE }}
                    >
                      <span className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-current" />
                      <span className="absolute top-1/2 left-0 h-px w-full -translate-y-1/2 bg-current" />
                    </motion.span>
                  </button>
                </dt>
                <AnimatePresence initial={false}>
                  {isOpen ? (
                    <motion.dd
                      initial={still ? false : { height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.45, ease: EASE }}
                      className="overflow-hidden"
                    >
                      <p className="measure-wide pb-6 text-[0.98rem] leading-relaxed text-bone-dim">
                        {item.a}
                      </p>
                    </motion.dd>
                  ) : null}
                </AnimatePresence>
              </div>
            );
          })}
        </dl>
      </div>
    </section>
  );
}
