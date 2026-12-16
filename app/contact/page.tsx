import type { Metadata } from "next";
import { process, studio } from "@/lib/content";
import PageHeader from "@/components/PageHeader";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description: "Tell RadLabs what you are trying to move. We reply within two working days.",
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        meta="Reply within two working days"
        lines={["Bring the brief."]}
        lede="Tell us what you are trying to move. If we are not the right studio for it, we will say so in the first call and point you somewhere better."
      />

      <div className="shell grid gap-14 pb-[clamp(4rem,12vh,8rem)] md:grid-cols-[minmax(0,1.5fr)_1fr]">
        <ContactForm />

        <aside className="space-y-8 self-start md:sticky md:top-28">
          <div>
            <p className="text-[0.78rem] text-bone-dim">Direct</p>
            <ul className="mt-3 space-y-2 text-[0.95rem]">
              <li>
                <a href={`mailto:${studio.email}`} className="transition-colors hover:text-violet">
                  {studio.email}
                </a>
              </li>
              <li className="text-bone-dim">{studio.location}</li>
            </ul>
          </div>

          <div>
            <p className="text-[0.78rem] text-bone-dim">What happens next</p>
            <ol className="mt-3 space-y-3">
              {process.map((phase, i) => (
                <li key={phase.step} className="border-b hairline pb-3">
                  <span className="display text-[0.8rem] text-bone-dim tabular-nums">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="ml-3 text-[0.92rem]">{phase.step}</span>
                </li>
              ))}
            </ol>
          </div>

          <p className="measure text-[0.85rem] leading-relaxed text-bone-dim">
            We take on a small number of projects at a time. If the calendar is full we will tell you
            when it opens rather than stretch the work thin.
          </p>
        </aside>
      </div>
    </>
  );
}
