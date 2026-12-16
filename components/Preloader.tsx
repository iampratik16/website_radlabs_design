"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  animate,
  useMotionValue,
  useTransform,
} from "framer-motion";
import { studio } from "@/lib/content";

const IntroContext = createContext(false);
/** True once the intro has finished (or was skipped), so the hero knows to go. */
export const useIntroDone = () => useContext(IntroContext);

// Four disciplines read in parallel. They differ by how far each bar
// travels, not by colour — the intro is monochrome on purpose now.
const BANDS = [
  { label: "Brand", to: 0.92 },
  { label: "Web", to: 1 },
  { label: "Growth", to: 0.74 },
  { label: "Merch", to: 0.86 },
];

const EASE = [0.83, 0, 0.17, 1] as const;

export function IntroProvider({ children }: { children: ReactNode }) {
  const still = useReducedMotion();
  const [done, setDone] = useState(true);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    // Once per session: a second look at the loader is a cost, not a delight.
    const seen = sessionStorage.getItem("radlabs:intro");
    if (seen || still) return;
    setDone(false);
    sessionStorage.setItem("radlabs:intro", "1");
  }, [still]);

  useEffect(() => {
    if (done) return;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [done]);

  return (
    <IntroContext.Provider value={done}>
      {children}
      {mounted ? (
        <AnimatePresence>
          {!done ? <Readout key="intro" onDone={() => setDone(true)} /> : null}
        </AnimatePresence>
      ) : null}
    </IntroContext.Provider>
  );
}

function Readout({ onDone }: { onDone: () => void }) {
  const count = useMotionValue(0);
  const printed = useTransform(count, (v) => String(Math.round(v)).padStart(3, "0"));
  const [collapsing, setCollapsing] = useState(false);

  useEffect(() => {
    const run = animate(count, 100, { duration: 2.1, ease: [0.22, 1, 0.36, 1] });
    const collapse = setTimeout(() => setCollapsing(true), 2150);
    const finish = setTimeout(onDone, 2950);
    return () => {
      run.stop();
      clearTimeout(collapse);
      clearTimeout(finish);
    };
  }, [count, onDone]);

  return (
    <motion.div
      className="fixed inset-0 z-[90] flex flex-col justify-between bg-ink px-[clamp(1.25rem,5vw,4.5rem)] py-[clamp(1.5rem,4vh,3rem)]"
      exit={{ y: "-100%" }}
      transition={{ duration: 0.95, ease: EASE }}
      role="status"
      aria-label="Loading RadLabs"
    >
      <div className="flex items-baseline justify-between">
        <span className="logotype text-[clamp(1.5rem,2.6vw,2.1rem)]">
          {studio.logo}
        </span>
        <span className="font-sans text-[0.7rem] tracking-[0.2em] text-bone-dim">
          CALIBRATING
        </span>
      </div>

      <div className="flex w-full flex-col gap-[clamp(0.5rem,1.4vh,1rem)]">
        {BANDS.map((band, i) => (
          <motion.div
            key={band.label}
            className="flex items-center gap-4"
            animate={
              collapsing
                ? { y: (1.5 - i) * 14, opacity: i === 1 ? 1 : 0 }
                : { y: 0, opacity: 1 }
            }
            transition={{ duration: 0.7, ease: EASE }}
          >
            <span className="w-16 shrink-0 font-sans text-[0.65rem] uppercase tracking-[0.16em] text-bone-dim sm:w-20">
              {band.label}
            </span>
            <span className="relative h-px flex-1 bg-bone/10">
              <motion.span
                className="absolute inset-y-0 left-0 block bg-bone"
                initial={{ width: "0%" }}
                animate={{ width: `${band.to * 100}%` }}
                transition={{ duration: 2, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              />
            </span>
          </motion.div>
        ))}
      </div>

      <div className="flex items-end justify-between gap-6">
        <p className="measure font-sans text-[0.8rem] leading-snug text-bone-dim">
          {studio.tagline}
        </p>
        <motion.span
          className="display text-[clamp(3.5rem,13vw,10rem)] leading-none"
          animate={collapsing ? { opacity: 0, y: 20 } : { opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: EASE }}
        >
          <motion.span>{printed}</motion.span>
        </motion.span>
      </div>
    </motion.div>
  );
}
