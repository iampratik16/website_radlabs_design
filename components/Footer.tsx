"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { nav, services, studio } from "@/lib/content";

export default function Footer() {
  const [clock, setClock] = useState<string | null>(null);
  const still = useReducedMotion();

  // Rendered only after mount: the server has no business guessing the time.
  useEffect(() => {
    const tick = () =>
      setClock(
        new Intl.DateTimeFormat("en-GB", {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          timeZone: studio.timezone,
          hour12: false,
        }).format(new Date())
      );
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <footer className="relative overflow-hidden border-t hairline pt-[clamp(3rem,8vh,5rem)]">
      <div className="shell">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr_auto]">
          <div className="space-y-4">
            <p className="measure text-[clamp(1.1rem,2vw,1.6rem)] leading-snug">
              Got something that needs to move the numbers?
            </p>
            <a
              href={`mailto:${studio.email}`}
              className="group relative inline-block text-[0.95rem] text-bone-dim transition-colors hover:text-bone"
            >
              {studio.email}
              <span className="absolute inset-x-0 bottom-0 h-px origin-right scale-x-0 bg-current transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] group-hover:origin-left group-hover:scale-x-100" />
            </a>
          </div>

          <FooterColumn
            title="Site"
            links={[{ label: "Home", href: "/" }, ...nav]}
          />
          <FooterColumn
            title="Services"
            links={services.map((s) => ({ label: s.short, href: `/services#${s.slug}` }))}
          />

          <div className="space-y-2 text-[0.8rem] text-bone-dim md:text-right">
            <p>{studio.location}</p>
            <p className="tabular-nums">
              {clock ? `${clock} IST` : "—:—:—"}
            </p>
            <ul className="space-y-1 md:mt-4">
              {studio.socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    className="transition-colors hover:text-bone"
                    target={s.href.startsWith("http") ? "_blank" : undefined}
                    rel={s.href.startsWith("http") ? "noreferrer" : undefined}
                  >
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-[clamp(2rem,5vh,3rem)] flex flex-wrap items-center justify-between gap-3 border-t hairline pt-5 text-[0.72rem] text-bone-dim">
          <span>
            © {new Date().getFullYear()} {studio.entity}. All rights reserved.
          </span>
          <span>{studio.tagline}</span>
        </div>
      </div>

      {/* The wordmark runs off the bottom edge — the studio signs the page and
          the page is not big enough to hold the signature. */}
      <motion.div
        aria-hidden
        className="pointer-events-none mt-6 select-none"
        initial={still ? false : { y: 40, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
      >
        <span className="display block translate-y-[18%] text-center text-[20vw] leading-[0.75] text-bone/[0.055]">
          {studio.wordmark}
        </span>
      </motion.div>
    </footer>
  );
}

function FooterColumn({
  title,
  links,
}: {
  title: string;
  links: { label: string; href: string }[];
}) {
  return (
    <div>
      <p className="text-[0.78rem] text-bone-dim">{title}</p>
      <ul className="mt-3 space-y-2">
        {links.map((l) => (
          <li key={l.href + l.label}>
            <Link
              href={l.href}
              className="group relative inline-block text-[0.9rem] transition-colors hover:text-bone"
            >
              {l.label}
              <span className="absolute inset-x-0 bottom-0 h-px origin-right scale-x-0 bg-current transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] group-hover:origin-left group-hover:scale-x-100" />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
