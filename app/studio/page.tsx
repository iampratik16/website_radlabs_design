import type { Metadata } from "next";
import { capabilities, studio, studioPage } from "@/lib/content";
import PageHeader from "@/components/PageHeader";
import Media from "@/components/Media";
import { Rise } from "@/components/Reveal";
import CTA from "@/components/CTA";

export const metadata: Metadata = {
  title: "Studio",
  description: studioPage.lead,
};

export default function StudioPage() {
  return (
    <>
      <PageHeader
        meta={studio.location}
        lines={["A small studio", "that makes things."]}
        lede={studioPage.lead}
      />

      <div className="shell pb-[clamp(3rem,9vh,6rem)]">
        <Rise>
          <Media
            src="/media/svc-brand.mp4"
            poster="/media/svc-brand.jpg"
            wavelength="violet"
            className="aspect-[21/9] w-full"
            dim={0.3}
          />
        </Rise>

        {/* Stats */}
        <dl className="mt-[clamp(2.5rem,6vh,4rem)] grid grid-cols-2 gap-8 border-y hairline py-8 md:grid-cols-4">
          {studioPage.stats.map((s, i) => (
            <Rise key={s.label} index={i}>
              <dt className="sr-only">{s.label}</dt>
              <dd>
                <span className="display block text-[clamp(1.8rem,4vw,3.2rem)] leading-none">
                  {s.value}
                </span>
                <span className="mt-2 block text-[0.82rem] text-bone-dim">{s.label}</span>
              </dd>
            </Rise>
          ))}
        </dl>

        {/* Narrative */}
        <div className="mt-[clamp(2.5rem,7vh,4.5rem)] grid gap-10 md:grid-cols-[1fr_minmax(0,1.6fr)]">
          <h2 className="display self-start text-[clamp(1.6rem,3.4vw,2.6rem)] md:sticky md:top-28">
            Why we built it this way
          </h2>
          <div className="space-y-6">
            {studioPage.body.map((para, i) => (
              <Rise key={i} index={i}>
                <p className="measure-wide text-[clamp(1rem,1.5vw,1.18rem)] leading-relaxed text-bone-dim">
                  {para}
                </p>
              </Rise>
            ))}
          </div>
        </div>

        {/* Principles */}
        <div className="mt-[clamp(3rem,8vh,5rem)] grid gap-px overflow-hidden border hairline md:grid-cols-3">
          {studioPage.principles.map((p, i) => (
            <Rise key={p.title} index={i} className="bg-ink-2 p-7">
              <h3 className="display text-[clamp(1.1rem,1.9vw,1.5rem)]">{p.title}</h3>
              <p className="mt-3 text-[0.9rem] leading-relaxed text-bone-dim">{p.body}</p>
            </Rise>
          ))}
        </div>

        {/* Capabilities */}
        <div className="mt-[clamp(3rem,8vh,5rem)]">
          <p className="text-[0.78rem] text-bone-dim">Capabilities</p>
          <ul className="mt-4 flex flex-wrap gap-2">
            {capabilities.map((c) => (
              <li
                key={c}
                className="rounded-full border hairline px-4 py-2 text-[0.82rem] text-bone-dim transition-colors duration-300 hover:border-violet hover:text-bone"
              >
                {c}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <CTA />
    </>
  );
}
