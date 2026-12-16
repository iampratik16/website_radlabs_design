"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { process } from "@/lib/content";
import { RevealLines, Rise } from "./Reveal";

/**
 * The only numbered section on the site, because this is the only content that
 * is genuinely a sequence. The spine fills as you move through it, so the
 * motion reports progress rather than decorating the panel.
 */
export default function Process() {
  const ref = useRef<HTMLDivElement>(null);
  const still = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 72%", "end 60%"],
  });
  const fill = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section className="relative border-t hairline bg-ink-2/50 py-[clamp(4rem,12vh,9rem)]">
      <div className="shell">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <RevealLines
            as="h2"
            lines={["Listen. Build. Run."]}
            className="display text-[clamp(2.2rem,6.5vw,5.5rem)]"
          />
          <p className="measure text-[0.95rem] leading-relaxed text-bone-dim md:pb-3">
            Three phases, no theatre. You see real work from the second week, so the expensive
            surprises happen while they are still cheap.
          </p>
        </div>

        <div ref={ref} className="mt-[clamp(2.5rem,7vh,4.5rem)]">
          {/* The spine */}
          <div className="relative h-px w-full bg-bone/10">
            <motion.div
              aria-hidden
              className="spectrum-rule absolute inset-y-0 left-0"
              style={still ? { width: "100%" } : { width: fill }}
            />
          </div>

          <ol className="mt-10 grid gap-x-10 gap-y-12 md:grid-cols-3">
            {process.map((phase, i) => (
              <Rise key={phase.step} index={i}>
                <li className="relative">
                  <div className="flex items-baseline gap-4">
                    <span className="display text-[0.95rem] text-bone-dim tabular-nums">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <h3 className="display text-[clamp(1.6rem,3.2vw,2.6rem)]">{phase.step}</h3>
                  </div>
                  <p className="measure mt-4 text-[0.95rem] leading-relaxed text-bone-dim">
                    {phase.body}
                  </p>
                  <ul className="mt-5 space-y-2">
                    {phase.detail.map((d) => (
                      <li
                        key={d}
                        className="border-b hairline pb-2 text-[0.82rem] text-bone-dim"
                      >
                        {d}
                      </li>
                    ))}
                  </ul>
                </li>
              </Rise>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
