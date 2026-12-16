"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import type { ReactNode } from "react";

const EASE = [0.16, 1, 0.3, 1] as const;

/**
 * Line-by-line display reveal. The lines rise out of a clipping mask while the
 * variable-width axis settles from condensed to wide — the type treatment is
 * the motion, rather than a fade-up bolted onto it.
 */
export function RevealLines({
  lines,
  className = "",
  delay = 0,
  stagger = 0.09,
  as: Tag = "h2",
}: {
  lines: string[];
  className?: string;
  delay?: number;
  stagger?: number;
  as?: "h1" | "h2" | "h3" | "p";
}) {
  const still = useReducedMotion();

  return (
    <Tag className={className}>
      {lines.map((line, i) => (
        <span key={line + i} className="block overflow-hidden pb-[0.06em]">
          <motion.span
            className="block will-change-transform"
            initial={still ? false : { y: "105%", fontStretch: "76%", opacity: 0 }}
            whileInView={{ y: "0%", fontStretch: "112%", opacity: 1 }}
            viewport={{ once: true, margin: "-12% 0px" }}
            transition={{
              duration: 1.15,
              delay: delay + i * stagger,
              ease: EASE,
            }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}

/** Splits a sentence into word spans that rise in sequence. */
export function RevealWords({
  text,
  className = "",
  delay = 0,
}: {
  text: string;
  className?: string;
  delay?: number;
}) {
  const still = useReducedMotion();
  const words = text.split(" ");

  return (
    <p className={className}>
      {words.map((word, i) => (
        <span key={word + i} className="inline-block overflow-hidden align-bottom">
          <motion.span
            className="inline-block"
            initial={still ? false : { y: "110%" }}
            whileInView={{ y: "0%" }}
            viewport={{ once: true, margin: "-10% 0px" }}
            transition={{ duration: 0.8, delay: delay + i * 0.022, ease: EASE }}
          >
            {word}
            {i < words.length - 1 ? " " : ""}
          </motion.span>
        </span>
      ))}
    </p>
  );
}

const riseVariants: Variants = {
  hidden: { opacity: 0, y: 26 },
  shown: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, delay: i * 0.07, ease: EASE },
  }),
};

/** General-purpose entrance for non-type content (media, rows, figures). */
export function Rise({
  children,
  className = "",
  index = 0,
}: {
  children: ReactNode;
  className?: string;
  index?: number;
}) {
  const still = useReducedMotion();

  return (
    <motion.div
      className={className}
      custom={index}
      variants={riseVariants}
      initial={still ? false : "hidden"}
      whileInView="shown"
      viewport={{ once: true, margin: "-8% 0px" }}
    >
      {children}
    </motion.div>
  );
}

/** The spectrum rule, drawn left to right as it enters. */
export function SpectrumRule({ className = "", delay = 0 }: { className?: string; delay?: number }) {
  const still = useReducedMotion();

  return (
    <motion.div
      aria-hidden
      className={`spectrum-rule ${className}`}
      initial={still ? false : { scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 1.3, delay, ease: EASE }}
    />
  );
}
