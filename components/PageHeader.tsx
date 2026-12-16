import { RevealLines, SpectrumRule } from "./Reveal";

/** Shared opening for inner pages — keeps every route on the same rhythm. */
export default function PageHeader({
  lines,
  lede,
  meta,
}: {
  lines: string[];
  lede?: string;
  meta?: string;
}) {
  return (
    <header className="shell pb-[clamp(2rem,6vh,3.5rem)] pt-[clamp(7rem,18vh,12rem)]">
      {meta ? <p className="mb-5 text-[0.8rem] text-bone-dim">{meta}</p> : null}
      <RevealLines
        as="h1"
        lines={lines}
        className="display text-[clamp(2.6rem,9vw,8rem)]"
      />
      <SpectrumRule className="mt-[clamp(1.75rem,4vh,2.75rem)]" />
      {lede ? (
        <p className="measure-wide mt-6 text-[clamp(1rem,1.6vw,1.3rem)] leading-relaxed text-bone-dim">
          {lede}
        </p>
      ) : null}
    </header>
  );
}
