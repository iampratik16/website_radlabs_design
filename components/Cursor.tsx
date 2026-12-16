"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring, useReducedMotion } from "framer-motion";

/**
 * A lens, not a dot: a thin ring that widens over anything interactive and
 * picks up the hovered element's wavelength. Fine-pointer devices only.
 */
export default function Cursor() {
  const still = useReducedMotion();
  const [live, setLive] = useState(false);
  const [grown, setGrown] = useState(false);
  const [label, setLabel] = useState<string | null>(null);
  const [tint, setTint] = useState("#EDE9F2");

  const mx = useMotionValue(-100);
  const my = useMotionValue(-100);
  const x = useSpring(mx, { stiffness: 900, damping: 42, mass: 0.22 });
  const y = useSpring(my, { stiffness: 900, damping: 42, mass: 0.22 });

  useEffect(() => {
    if (still) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    setLive(true);
    document.body.dataset.cursor = "on";

    const move = (e: PointerEvent) => {
      mx.set(e.clientX);
      my.set(e.clientY);

      const el = (e.target as HTMLElement)?.closest<HTMLElement>(
        "a, button, [data-cursor-grow], [data-cursor-label]"
      );
      setGrown(Boolean(el));
      setLabel(el?.dataset.cursorLabel ?? null);
      setTint(el?.dataset.cursorTint ?? "#EDE9F2");
    };

    window.addEventListener("pointermove", move, { passive: true });
    return () => {
      window.removeEventListener("pointermove", move);
      delete document.body.dataset.cursor;
    };
  }, [mx, my, still]);

  if (!live) return null;

  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-[70] flex items-center justify-center rounded-full border"
      style={{ x, y, translateX: "-50%", translateY: "-50%", borderColor: tint }}
      animate={{
        width: label ? 108 : grown ? 56 : 14,
        height: label ? 108 : grown ? 56 : 14,
        backgroundColor: grown ? `${tint}00` : tint,
      }}
      transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
    >
      {label ? (
        <span
          className="text-[0.62rem] font-medium uppercase tracking-[0.14em]"
          style={{ color: tint }}
        >
          {label}
        </span>
      ) : null}
    </motion.div>
  );
}
