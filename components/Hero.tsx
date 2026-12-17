"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { hero, studio, SPECTRUM } from "@/lib/content";
import { useIntroDone } from "./Preloader";
import { ActionButton } from "./Magnetic";
import CrystalizedBall from "./CrystalizedBall";

const EASE = [0.16, 1, 0.3, 1] as const;

/**
 * Editorial split rather than a full-bleed bed: on paper, type needs its own
 * ground to sit on. The clip is a framed panel beside the headline, which also
 * guarantees contrast instead of relying on a veil over a bright image.
 */
export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const ready = useIntroDone();
  const still = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const panelY = useTransform(scrollYProgress, [0, 1], ["0%", "-14%"]);
  const typeY = useTransform(scrollYProgress, [0, 1], ["0%", "-22%"]);

  return (
    <section ref={ref} className="relative overflow-hidden pt-[clamp(6.5rem,16vh,10rem)]">
      <div className="shell">
        {/* Stacked and centred: the headline reads first, the ball sits
            directly under it as the thing those words describe. */}
        <div className="flex flex-col items-center gap-[clamp(1.5rem,5vh,3.5rem)]">
          <motion.div style={still ? undefined : { y: typeY }}>
            <h1 className="display text-center text-[clamp(2.5rem,8.4vw,7.6rem)]">
              {hero.lines.map((line, i) => (
                <span key={line} className="block overflow-hidden pb-[0.055em]">
                  <motion.span
                    className="block will-change-transform"
                    initial={still ? false : { y: "108%", fontStretch: "72%" }}
                    animate={ready ? { y: "0%", fontStretch: "112%" } : undefined}
                    transition={{ duration: 1.25, delay: 0.1 + i * 0.1, ease: EASE }}
                  >
                    {line}
                  </motion.span>
                </span>
              ))}
            </h1>
          </motion.div>

          {/* The ball, framed. It is the hero's only light source, so it
              earns the contrast the headline sits against. */}
          <motion.div
            className="w-full max-w-[clamp(17rem,50vh,32rem)] overflow-hidden rounded-sm"
            initial={still ? false : { opacity: 0, y: 32 }}
            animate={ready ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 1.1, delay: 0.45, ease: EASE }}
          >
            <motion.div
              className="aspect-square w-full"
              style={still ? undefined : { y: panelY }}
            >
              {/* nebula is #9478FF out of the box; pinned to the brand violet
                  so it matches the pull-quotes and the rule below. */}
              <CrystalizedBall preset="nebula" color={SPECTRUM.violet} size={0.78} />
            </motion.div>
          </motion.div>
        </div>

        {/* The rule the preloader's four bands folded into. */}
        <motion.div
          aria-hidden
          className="spectrum-rule mt-[clamp(1.5rem,4vh,2.5rem)] h-[2px]"
          initial={still ? false : { scaleX: 0 }}
          animate={ready ? { scaleX: 1 } : undefined}
          transition={{ duration: 1.5, delay: 0.42, ease: EASE }}
        />

        <motion.div
          className="mt-[clamp(1.25rem,3vh,2rem)] flex flex-col gap-8 pb-[clamp(3rem,8vh,5rem)] md:flex-row md:items-end md:justify-between"
          initial={still ? false : { opacity: 0, y: 24 }}
          animate={ready ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 0.9, delay: 0.7, ease: EASE }}
        >
          <div className="max-w-[54ch] space-y-3">
            <p className="text-[clamp(1.05rem,1.6vw,1.35rem)] leading-snug text-bone">{hero.lede}</p>
            <p className="text-[0.95rem] leading-relaxed text-bone-dim">{hero.value}</p>
          </div>

          <div className="flex shrink-0 flex-wrap items-center gap-5">
            <ActionButton label={hero.cta.label} href={hero.cta.href} />
            <a
              href={hero.secondary.href}
              className="group relative py-2 text-[0.95rem] text-bone-dim transition-colors hover:text-bone"
            >
              {hero.secondary.label}
              <span className="absolute inset-x-0 bottom-0 h-px origin-right scale-x-0 bg-current transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] group-hover:origin-left group-hover:scale-x-100" />
            </a>
            <span className="hidden text-[0.72rem] text-bone-faint lg:block">{studio.location}</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
