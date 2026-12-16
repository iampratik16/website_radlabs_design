import type { Metadata } from "next";
import { SPECTRUM, process, services } from "@/lib/content";
import PageHeader from "@/components/PageHeader";
import Media from "@/components/Media";
import { Rise } from "@/components/Reveal";
import CTA from "@/components/CTA";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Branding, websites, growth marketing and merchandise — four disciplines run from one room at RadLabs.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        meta="Branding · Websites · Growth · Merchandise"
        lines={["What we do,", "and how deep."]}
        lede="Four disciplines, deliberately. We would rather do these properly than offer fifteen and mean none of them."
      />

      <div className="shell pb-[clamp(3rem,8vh,5rem)]">
        {services.map((service, i) => {
          const tint = SPECTRUM[service.wavelength];

          return (
            <section
              key={service.slug}
              id={service.slug}
              className="scroll-mt-28 border-t hairline py-[clamp(2.5rem,7vh,4.5rem)]"
            >
              <div className="grid gap-10 md:grid-cols-[1fr_minmax(0,1.15fr)] md:items-start">
                <Rise>
                  <div className="md:sticky md:top-28">
                    <div className="flex items-baseline gap-4">
                      <span
                        aria-hidden
                        className="h-2 w-2 shrink-0 rounded-full"
                        style={{ background: tint }}
                      />
                      <h2 className="display text-[clamp(2rem,5.5vw,4.2rem)]">{service.title}</h2>
                    </div>
                    <p
                      className="mt-4 text-[clamp(1.05rem,1.8vw,1.5rem)] leading-snug"
                      style={{ color: tint }}
                    >
                      {service.promise}
                    </p>
                    <p className="measure mt-4 text-[0.95rem] leading-relaxed text-bone-dim">
                      {service.body}
                    </p>
                  </div>
                </Rise>

                <Rise index={1} className="space-y-6">
                  <Media
                    src={service.media}
                    poster={service.poster}
                    wavelength={service.wavelength}
                    className="aspect-[16/10] w-full"
                    dim={0.26}
                  />
                  <div>
                    <p className="text-[0.78rem] text-bone-dim">What you get</p>
                    <ul className="mt-3 grid gap-x-8 sm:grid-cols-2">
                      {service.deliverables.map((d) => (
                        <li
                          key={d}
                          className="border-b hairline py-2.5 text-[0.9rem] transition-colors duration-300 hover:text-bone"
                        >
                          {d}
                        </li>
                      ))}
                    </ul>
                  </div>
                </Rise>
              </div>
            </section>
          );
        })}
      </div>

      {/* How an engagement actually runs */}
      <section className="border-t hairline bg-ink-2/50 py-[clamp(3rem,9vh,6rem)]">
        <div className="shell">
          <h2 className="display text-[clamp(1.8rem,5vw,3.6rem)]">How an engagement runs</h2>
          <ol className="mt-10 grid gap-10 md:grid-cols-3">
            {process.map((phase, i) => (
              <Rise key={phase.step} index={i}>
                <li>
                  <div className="flex items-baseline gap-4">
                    <span className="display text-[0.9rem] text-bone-dim tabular-nums">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <h3 className="display text-[clamp(1.4rem,2.8vw,2.2rem)]">{phase.step}</h3>
                  </div>
                  <p className="measure mt-3 text-[0.92rem] leading-relaxed text-bone-dim">
                    {phase.body}
                  </p>
                </li>
              </Rise>
            ))}
          </ol>
        </div>
      </section>

      <CTA />
    </>
  );
}
