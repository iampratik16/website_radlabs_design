"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring, useReducedMotion } from "framer-motion";
import { SPECTRUM, services } from "@/lib/content";
import Media from "./Media";
import { RevealLines, SpectrumRule } from "./Reveal";

const EASE = [0.16, 1, 0.3, 1] as const;

/**
 * Services as full-bleed rows rather than a grid of identical cards. Each row
 * carries its own wavelength, which bleeds in on hover or keyboard focus and
 * brings a clip of the work with it.
 */
export default function ServiceRows() {
  const [active, setActive] = useState<number | null>(null);
  const [placed, setPlaced] = useState(false);
  const wrap = useRef<HTMLDivElement>(null);
  const still = useReducedMotion();

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const px = useSpring(mx, { stiffness: 260, damping: 28, mass: 0.4 });
  const py = useSpring(my, { stiffness: 260, damping: 28, mass: 0.4 });

  const track = (e: React.MouseEvent) => {
    const r = wrap.current?.getBoundingClientRect();
    if (!r) return;
    const x = e.clientX - r.left;
    const y = e.clientY - r.top;
    if (!placed) {
      // Springs rest at 0, so without a jump the panel flies in from the
      // container's top-left corner across the rows on first hover.
      px.jump(x);
      py.jump(y);
      setPlaced(true);
    }
    mx.set(x);
    my.set(y);
  };

  const current = active !== null ? services[active] : null;

  return (
    <section id="services" className="relative py-[clamp(4rem,12vh,9rem)]">
      <div className="shell">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <RevealLines
            as="h2"
            lines={["Four disciplines,", "one room."]}
            className="display text-[clamp(2.2rem,6.5vw,5.5rem)]"
          />
          <p className="measure text-[0.95rem] leading-relaxed text-bone-dim md:pb-3">
            The people who name the thing also design it, ship it and read the numbers on it.
            Nothing gets handed off and lost in translation.
          </p>
        </div>
        <SpectrumRule className="mt-[clamp(2rem,5vh,3.5rem)]" />
      </div>

      <div ref={wrap} className="relative mt-2" onMouseMove={track}>
        {services.map((service, i) => {
          const tint = SPECTRUM[service.wavelength];
          const on = active === i;

          return (
            <Link
              key={service.slug}
              href={`/services#${service.slug}`}
              className="group relative block border-b hairline"
              onMouseEnter={() => setActive(i)}
              onMouseLeave={() => { setActive(null); setPlaced(false); }}
              onFocus={() => setActive(i)}
              onBlur={() => setActive(null)}
              data-cursor-label="Explore"
              data-cursor-tint={tint}
            >
              {/* Wavelength wash — the row tells you which signal it is. */}
              <motion.span
                aria-hidden
                className="absolute inset-0 origin-bottom"
                style={{
                  background: `linear-gradient(90deg, ${tint}26 0%, ${tint}0A 42%, transparent 72%)`,
                }}
                initial={false}
                animate={{ opacity: on ? 1 : 0, scaleY: on ? 1 : 0.7 }}
                transition={{ duration: 0.55, ease: EASE }}
              />

              <div className="shell relative flex flex-col gap-4 py-[clamp(1.6rem,4.5vh,2.9rem)] md:flex-row md:items-center md:gap-10">
                <motion.h3
                  className="display shrink-0 text-[clamp(1.8rem,4.6vw,3.8rem)] md:w-[46%]"
                  animate={still ? undefined : { x: on ? 14 : 0 }}
                  transition={{ duration: 0.55, ease: EASE }}
                >
                  {service.title}
                </motion.h3>

                <div className="min-w-0 flex-1 space-y-2">
                  <p
                    className="text-[clamp(1rem,1.5vw,1.25rem)] leading-snug transition-colors duration-500"
                    style={{ color: on ? tint : undefined }}
                  >
                    {service.promise}
                  </p>
                  <p className="measure-wide text-[0.9rem] leading-relaxed text-bone-dim">
                    {service.body}
                  </p>
                </div>

                {/* Mobile keeps a real thumbnail; the cursor preview is desktop-only. */}
                <Media
                  src={service.media}
                  poster={service.poster}
                  wavelength={service.wavelength}
                  className="aspect-[16/9] w-full rounded-sm md:hidden"
                  dim={0.3}
                />
              </div>
            </Link>
          );
        })}

        {/* The clip rides the pointer across the rows. */}
        <AnimatePresence>
          {current && placed && !still ? (
            <motion.div
              key={current.slug}
              className="pointer-events-none absolute left-0 top-0 z-20 hidden w-[clamp(16rem,22vw,24rem)] md:block"
              style={{ x: px, y: py, translateX: "-50%", translateY: "-50%" }}
              initial={{ opacity: 0, scale: 0.86 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.4, ease: EASE }}
            >
              <Media
                src={current.media}
                poster={current.poster}
                wavelength={current.wavelength}
                className="aspect-[4/5] w-full"
                dim={0.18}
              />
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </section>
  );
}
