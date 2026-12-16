"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { cta, capabilities } from "@/lib/content";
import { ActionButton } from "./Magnetic";
import { RevealLines } from "./Reveal";

export default function CTA() {
  const ref = useRef<HTMLElement>(null);
  const still = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  // Two marquee lanes drift opposite ways, tied to scroll — no idle animation.
  const laneA = useTransform(scrollYProgress, [0, 1], ["2%", "-22%"]);
  const laneB = useTransform(scrollYProgress, [0, 1], ["-22%", "2%"]);

  return (
    <section ref={ref} className="relative overflow-hidden py-[clamp(4rem,12vh,9rem)]">
      <div className="shell relative z-10 flex flex-col items-start gap-8">
        <RevealLines
          as="h2"
          lines={["Bring the brief.", "We'll bring the craft."]}
          className="display text-[clamp(2.4rem,8vw,7rem)]"
        />
        <p className="measure-wide text-[clamp(0.98rem,1.4vw,1.15rem)] leading-relaxed text-bone-dim">
          {cta.body}
        </p>
        <ActionButton label={cta.action.label} href={cta.action.href} tone="violet" />
      </div>

      {/* Capability lanes: the long tail of what we do, read as texture. */}
      <div
        aria-hidden
        className="pointer-events-none mt-[clamp(3rem,8vh,5rem)] select-none space-y-3 opacity-[0.22]"
      >
        {[laneA, laneB].map((lane, idx) => (
          <motion.div
            key={idx}
            className="flex w-max gap-10 whitespace-nowrap"
            style={still ? undefined : { x: lane }}
          >
            {[...capabilities, ...capabilities].map((c, i) => (
              <span key={c + i} className="display text-[clamp(1.6rem,4vw,3.4rem)]">
                {c}
              </span>
            ))}
          </motion.div>
        ))}
      </div>
    </section>
  );
}
