import Link from "next/link";
import { SpectrumRule } from "@/components/Reveal";

export default function NotFound() {
  return (
    <section className="shell flex min-h-[72svh] flex-col justify-center py-32">
      <h1 className="display text-[clamp(3rem,12vw,9rem)]">Nothing here.</h1>
      <SpectrumRule className="mt-8" />
      <p className="measure mt-6 text-[1rem] leading-relaxed text-bone-dim">
        That page does not exist — it may have moved, or the link may be mistyped.
      </p>
      <div className="mt-8 flex gap-6 text-[0.95rem]">
        <Link href="/" className="underline underline-offset-4 transition-colors hover:text-violet">
          Back to home
        </Link>
        <Link href="/work" className="underline underline-offset-4 transition-colors hover:text-violet">
          See the work
        </Link>
      </div>
    </section>
  );
}
