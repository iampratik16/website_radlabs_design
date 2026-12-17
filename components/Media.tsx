"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { SPECTRUM, type Wavelength } from "@/lib/content";

/**
 * `basePath` only rewrites Next's own asset URLs and next/link hrefs — a raw
 * src="/media/x.mp4" stays root-absolute and 404s when the site is served from
 * a subpath (GitHub Pages). Every asset on the site enters through this
 * component, so prefixing here covers all of them.
 */
const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const asset = (path?: string) =>
  path && path.startsWith("/") ? `${BASE}${path}` : path;

/**
 * A video bed that degrades in three steps: clip → poster → a tinted field in
 * the subject's wavelength. Nothing in the layout depends on the file
 * existing, so the site is never broken by a missing asset.
 *
 * Offscreen clips are paused — a page of looping video that nobody is looking
 * at is the single biggest avoidable cost on a site like this.
 */
export default function Media({
  src,
  poster,
  wavelength = "violet",
  className = "",
  dim = 0.18,
  ground = "ink",
}: {
  src?: string;
  poster?: string;
  wavelength?: Wavelength;
  className?: string;
  /** 0–1 ink veil over the clip. Kept low: the imagery is the light. */
  dim?: number;
  /** Set to "chalk" on a light surface so the fallback field matches it. */
  ground?: "ink" | "chalk";
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const [failed, setFailed] = useState(false);
  const still = useReducedMotion();
  const tint = SPECTRUM[wavelength];

  useEffect(() => {
    const el = ref.current;
    if (!el || still) return;

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) el.play().catch(() => {});
        else el.pause();
      },
      { rootMargin: "120px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [still]);

  return (
    <div className={`relative overflow-hidden bg-ink-2 ${className}`}>
      {/* Step 3: the field that is always there. */}
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          background: `radial-gradient(120% 90% at 22% 18%, ${tint}2E 0%, transparent 58%), radial-gradient(90% 70% at 85% 92%, ${tint}1A 0%, transparent 60%), ${ground === "chalk" ? "linear-gradient(145deg, #E4E3EE 0%, #D6D4E4 70%)" : "linear-gradient(145deg, #17102A 0%, #0E0A18 70%)"}`,
        }}
      />

      {src && !failed && !still ? (
        <video
          ref={ref}
          className="absolute inset-0 h-full w-full object-cover"
          src={asset(src)}
          poster={asset(poster)}
          muted
          loop
          playsInline
          preload="metadata"
          aria-hidden
          onError={() => setFailed(true)}
        />
      ) : null}

      {/* Readability veil. */}
      <div
        aria-hidden
        className="absolute inset-0"
        style={{ background: `rgba(14,10,24,${dim})` }}
      />
    </div>
  );
}
