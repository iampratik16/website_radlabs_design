import Link from "next/link";
import type { Metadata } from "next";
import { DISCIPLINE_LABEL, SPECTRUM, projects, workPage } from "@/lib/content";
import PageHeader from "@/components/PageHeader";
import Media from "@/components/Media";
import { Rise } from "@/components/Reveal";
import CTA from "@/components/CTA";

export const metadata: Metadata = {
  title: "Work",
  description: workPage.lede,
};

export default function WorkPage() {
  return (
    <>
      <PageHeader
        meta={`${projects.length} live client sites`}
        lines={workPage.headline}
        lede={workPage.lede}
      />

      <div className="shell flex flex-col gap-[clamp(3rem,9vh,6rem)] pb-[clamp(3rem,10vh,7rem)]">
        {projects.map((project, i) => {
          const tint = SPECTRUM[project.wavelength];
          // Alternating offsets keep a long list from reading as a table.
          const offset = i % 2 === 0 ? "md:pr-[8%]" : "md:ml-auto md:pl-[8%]";

          return (
            <Rise key={project.slug} index={i % 2} className={`w-full md:w-[84%] ${offset}`}>
              <Link
                href={`/work/${project.slug}`}
                className="group block"
                data-cursor-label="Open case"
                data-cursor-tint={tint}
              >
                <div className="relative overflow-hidden rounded-sm">
                  <Media
                    src={project.media}
                    poster={project.poster}
                    wavelength={project.wavelength}
                    className="aspect-[16/9] w-full transition-transform duration-[900ms] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.035]"
                    dim={0.05}
                  />
                  <span
                    aria-hidden
                    className="absolute inset-x-0 bottom-0 h-[3px] origin-left scale-x-0 transition-transform duration-700 ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-x-100"
                    style={{ background: tint }}
                  />
                </div>

                <div className="mt-6 grid gap-5 md:grid-cols-[1.4fr_1fr]">
                  <div>
                    <h2 className="display text-[clamp(1.6rem,3.4vw,2.9rem)]">{project.client}</h2>
                    <p className="measure-wide mt-3 text-[clamp(1rem,1.5vw,1.18rem)] leading-snug text-bone-dim">
                      {project.summary}
                    </p>
                  </div>

                  <div className="space-y-3 self-end border-t hairline pt-4">
                    <p className="text-[0.8rem]" style={{ color: tint }}>
                      {project.sector}
                    </p>
                    <ul className="space-y-1.5">
                      {project.disciplines.map((d) => (
                        <li key={d} className="text-[0.82rem] text-bone-dim">
                          {DISCIPLINE_LABEL[d]}
                        </li>
                      ))}
                    </ul>
                    <p className="text-[0.78rem] text-bone-faint">{project.domain}</p>
                  </div>
                </div>
              </Link>
            </Rise>
          );
        })}
      </div>

      <CTA />
    </>
  );
}
