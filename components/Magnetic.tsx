"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useMotionValue, useSpring, useReducedMotion } from "framer-motion";

type Props = {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  /** How far the element leans toward the pointer, in px. */
  strength?: number;
  className?: string;
  type?: "button" | "submit";
  disabled?: boolean;
};

/**
 * Leans toward the pointer and springs back on exit. Pointer-driven only, so
 * it never animates unprompted — and it degrades to a plain control for
 * keyboard users and anyone with reduced motion on.
 */
export default function Magnetic({
  children,
  href,
  onClick,
  strength = 14,
  className = "",
  type = "button",
  disabled,
}: Props) {
  const ref = useRef<HTMLElement | null>(null);
  const still = useReducedMotion();

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const x = useSpring(mx, { stiffness: 190, damping: 16, mass: 0.35 });
  const y = useSpring(my, { stiffness: 190, damping: 16, mass: 0.35 });

  const follow = (e: React.MouseEvent) => {
    if (still || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    mx.set(((e.clientX - (r.left + r.width / 2)) / r.width) * strength * 2);
    my.set(((e.clientY - (r.top + r.height / 2)) / r.height) * strength * 2);
  };

  const release = () => {
    mx.set(0);
    my.set(0);
  };

  const shared = {
    onMouseMove: follow,
    onMouseLeave: release,
    style: { x, y },
    className,
    "data-cursor-grow": true as const,
  };

  if (href) {
    const MotionLink = motion.create(Link);
    return (
      <MotionLink href={href} ref={ref as React.Ref<HTMLAnchorElement>} {...shared}>
        {children}
      </MotionLink>
    );
  }

  return (
    <motion.button
      ref={ref as React.Ref<HTMLButtonElement>}
      type={type}
      onClick={onClick}
      disabled={disabled}
      {...shared}
    >
      {children}
    </motion.button>
  );
}

/** The filled pill used for primary actions. */
export function ActionButton({
  label,
  href,
  onClick,
  tone = "bone",
  type,
  disabled,
}: {
  label: string;
  href?: string;
  onClick?: () => void;
  tone?: "bone" | "violet";
  type?: "button" | "submit";
  disabled?: boolean;
}) {
  const base =
    tone === "violet"
      ? "bg-violet text-[#0E0A18] hover:bg-bone hover:text-[#0E0A18]"
      : "bg-bone text-[#0E0A18] hover:bg-violet hover:text-[#0E0A18]";

  return (
    <Magnetic
      href={href}
      onClick={onClick}
      type={type}
      disabled={disabled}
      className={`group relative inline-flex items-center justify-center overflow-hidden rounded-full px-8 py-4 text-[0.95rem] font-medium tracking-tight transition-colors duration-500 disabled:opacity-50 ${base}`}
    >
      {/* Label swaps on a vertical slide — the hover state says the control is live. */}
      <span className="relative block overflow-hidden">
        <span className="block transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] group-hover:-translate-y-full">
          {label}
        </span>
        <span
          aria-hidden
          className="absolute inset-0 block translate-y-full transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] group-hover:translate-y-0"
        >
          {label}
        </span>
      </span>
    </Magnetic>
  );
}
