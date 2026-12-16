import Link from "next/link";
import { DISCIPLINE_LABEL, SPECTRUM_ON_LIGHT, projects, workPage } from "@/lib/content";
import Media from "./Media";
import { RevealLines, Rise } from "./Reveal";

/**
 * A light island inside the dark page. Two-column card grid, no horizontal
 * rail — the page scrolls normally and each project gets a real card.
 *
 * The headline is set light-weight here rather than at the page's usual 800:
 * the inversion is already loud, so the type does not need to shout too.
 */
export default function SelectedWork() {
  return (
    <section id="work" className="chalk py-[clamp(3.5rem,11vh,8rem)]">
      <div className="shell">
        <div className="grid items-start gap-6 md:grid-cols-[minmax(0,1.9fr)_minmax(0,1fr)] md:gap-12">
          <RevealLines
            as="h2"
            lines={workPage.headline}
            className="display text-[clamp(2.6rem,8.5vw,7.5rem)] font-[350] tracking-[-0.03em]"
          />
          <p className="max-w-[38ch] text-[clamp(0.75rem,0.95vw,0.88rem)] uppercase leading-relaxed tracking-[0.055em] text-chalk-dim md:pt-4">
            {workPage.lede}
          </p>
        </div>

        <div className="mt-[clamp(2.5rem,7vh,4.5rem)] grid gap-x-[clamp(1.25rem,3vw,3rem)] gap-y-[clamp(2.5rem,6vh,4.5rem)] md:grid-cols-2">
          {projects.map((project, i) => {
            const tint = SPECTRUM_ON_LIGHT[project.wavelength];

            return (
              <Rise key={project.slug} index={i % 2}>
                <Link
                  href={`/work/${project.slug}`}
                  className="group block"
                  data-cursor-label="View"
                  data-cursor-tint={tint}
                >
                  <div className="overflow-hidden rounded-xl bg-chalk-2">
                    <Media
                      src={project.media}
                      poster={project.poster}
                      wavelength={project.wavelength}
                      className="aspect-[4/3] w-full transition-transform duration-[1100ms] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.04]"
                      dim={0}
                      ground="chalk"
                    />
                  </div>

                  <p className="mt-5 text-[clamp(0.68rem,0.85vw,0.8rem)] uppercase tracking-[0.1em] text-chalk-dim">
                    {project.disciplines.map((d) => DISCIPLINE_LABEL[d]).join(" • ")}
                  </p>

                  <h3 className="display mt-2 text-[clamp(1.6rem,3.2vw,2.8rem)] font-[400] tracking-[-0.03em]">
                    <span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-left-bottom bg-no-repeat pb-1 transition-[background-size] duration-700 ease-[cubic-bezier(.16,1,.3,1)] group-hover:bg-[length:100%_1px]">
                      {project.client}
                    </span>
                  </h3>

                  <p className="measure-wide mt-2 text-[0.92rem] leading-relaxed text-chalk-dim">
                    {project.summary}
                  </p>
                </Link>
              </Rise>
            );
          })}
        </div>

        <div className="mt-[clamp(2.5rem,6vh,4rem)] border-t hairline pt-8">
          <Link
            href="/work"
            className="group inline-flex items-baseline gap-3 text-[clamp(1rem,1.6vw,1.3rem)]"
          >
            <span className="relative">
              See all work
              <span className="absolute inset-x-0 -bottom-1 h-px origin-right scale-x-0 bg-current transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] group-hover:origin-left group-hover:scale-x-100" />
            </span>
            <span className="text-chalk-dim">{projects.length} projects</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
