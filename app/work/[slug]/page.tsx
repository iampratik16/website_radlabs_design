import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { DISCIPLINE_LABEL, SPECTRUM, projects } from "@/lib/content";
import Media from "@/components/Media";
import { RevealLines, Rise, SpectrumRule } from "@/components/Reveal";
import CTA from "@/components/CTA";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return { title: "Project not found" };
  return {
    title: `${project.client} — ${project.sector}`,
    description: project.summary,
    openGraph: { images: [project.poster] },
  };
}

export default async function ProjectPage({ params }: Params) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();

  const tint = SPECTRUM[project.wavelength];
  const index = projects.findIndex((p) => p.slug === slug);
  const next = projects[(index + 1) % projects.length];

  const story = [
    { heading: "The brief", body: project.challenge },
    { heading: "What we did", body: project.solution },
    { heading: "Where it landed", body: project.outcome },
  ];

  return (
    <>
      <header className="shell pb-[clamp(2rem,5vh,3rem)] pt-[clamp(7rem,18vh,12rem)]">
        <p className="mb-5 flex flex-wrap items-center gap-x-5 gap-y-1 text-[0.8rem] text-bone-dim">
          <Link href="/work" className="transition-colors hover:text-bone">
            Work
          </Link>
          <span style={{ color: tint }}>{project.sector}</span>
        </p>
        <RevealLines
          as="h1"
          lines={[project.client]}
          className="display text-[clamp(2.4rem,8vw,7rem)]"
        />
        <p className="measure-wide mt-4 text-[clamp(1.1rem,2.2vw,1.8rem)] leading-tight text-bone-dim">
          {project.summary}
        </p>
        <SpectrumRule className="mt-[clamp(1.75rem,4vh,2.75rem)]" />
      </header>

      <div className="shell">
        <Rise>
          <Media
            src={project.media}
            poster={project.poster}
            wavelength={project.wavelength}
            className="aspect-[16/9] w-full rounded-sm"
            dim={0.04}
          />
        </Rise>

        {/* The client's own line, which the site they got is built around. */}
        <Rise>
          <figure className="mt-[clamp(2.5rem,7vh,4.5rem)] border-y hairline py-[clamp(2rem,5vh,3.5rem)]">
            <blockquote className="display text-[clamp(1.6rem,4.5vw,3.4rem)]" style={{ color: tint }}>
              “{project.line}”
            </blockquote>
            <figcaption className="mt-4 text-[0.82rem] text-bone-dim">
              The line {project.client} leads with, on{" "}
              <a
                href={project.url}
                target="_blank"
                rel="noreferrer"
                className="underline underline-offset-4 transition-colors hover:text-bone"
              >
                {project.domain}
              </a>
            </figcaption>
          </figure>
        </Rise>

        <div className="mt-[clamp(2.5rem,7vh,4.5rem)] grid gap-12 md:grid-cols-[1fr_minmax(0,2fr)]">
          <aside className="space-y-6 self-start md:sticky md:top-28">
            <div>
              <p className="text-[0.78rem] text-bone-dim">Disciplines</p>
              <ul className="mt-3 space-y-2">
                {project.disciplines.map((d) => (
                  <li key={d} className="border-b hairline pb-2 text-[0.9rem]">
                    {DISCIPLINE_LABEL[d]}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="text-[0.78rem] text-bone-dim">What we built</p>
              <ul className="mt-3 space-y-2">
                {project.build.map((b) => (
                  <li key={b} className="border-b hairline pb-2 text-[0.9rem] text-bone-dim">
                    {b}
                  </li>
                ))}
              </ul>
            </div>
            <a
              href={project.url}
              target="_blank"
              rel="noreferrer"
              className="group relative inline-block text-[0.9rem]"
              style={{ color: tint }}
            >
              Visit the live site
              <span className="absolute inset-x-0 bottom-0 h-px origin-right scale-x-0 bg-current transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] group-hover:origin-left group-hover:scale-x-100" />
            </a>
          </aside>

          <div className="space-y-[clamp(2rem,5vh,3.25rem)] pb-[clamp(2rem,6vh,4rem)]">
            {story.map((block, i) => (
              <Rise key={block.heading} index={i}>
                <section>
                  <h2 className="display text-[clamp(1.4rem,2.8vw,2.2rem)]">{block.heading}</h2>
                  <p className="measure-wide mt-3 text-[clamp(0.98rem,1.4vw,1.1rem)] leading-relaxed text-bone-dim">
                    {block.body}
                  </p>
                </section>
              </Rise>
            ))}
          </div>
        </div>

        {/* Next project */}
        <Link
          href={`/work/${next.slug}`}
          className="group block border-t hairline py-[clamp(2rem,6vh,4rem)]"
          data-cursor-label="Next"
          data-cursor-tint={SPECTRUM[next.wavelength]}
        >
          <p className="text-[0.78rem] text-bone-dim">Next project</p>
          <div className="mt-3 flex flex-wrap items-baseline justify-between gap-4">
            <h2 className="display text-[clamp(2rem,6vw,4.5rem)] transition-transform duration-700 ease-[cubic-bezier(.16,1,.3,1)] group-hover:translate-x-3">
              {next.client}
            </h2>
            <span className="text-[0.85rem] text-bone-dim">{next.sector}</span>
          </div>
        </Link>
      </div>

      <CTA />
    </>
  );
}
