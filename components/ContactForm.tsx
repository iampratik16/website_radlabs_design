"use client";

import { useState } from "react";
import { needs, studio } from "@/lib/content";
import { ActionButton } from "./Magnetic";

type State = "idle" | "sending" | "sent" | "error";

const FIELD =
  "w-full border-b hairline bg-transparent py-3 text-[1rem] text-bone outline-none transition-colors duration-300 placeholder:text-bone-dim/60 focus:border-violet";

export default function ContactForm() {
  const [state, setState] = useState<State>("idle");
  const [message, setMessage] = useState("");

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;

    setState("sending");
    setMessage("");

    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (res.ok) {
        setState("sent");
        form.reset();
        return;
      }

      // No working endpoint: 501 = no delivery target configured, 404/405 =
      // served by a static host. The enquiry still reaches the
      // studio: hand it to the visitor's mail client rather than losing it.
      if (res.status === 501 || res.status === 405 || res.status === 404) {
        const body = encodeURIComponent(
          `Name: ${data.name}\nCompany: ${data.company || "—"}\nNeeds: ${data.need || "—"}\n\n${data.brief}`
        );
        window.location.href = `mailto:${studio.email}?subject=${encodeURIComponent(
          `New enquiry — ${data.name}`
        )}&body=${body}`;
        setState("idle");
        return;
      }

      const payload = await res.json().catch(() => ({ error: "" }));
      setState("error");
      setMessage(payload.error || "That did not send. Try again, or email us directly.");
    } catch {
      setState("error");
      setMessage("No connection. Check your network, or email us directly.");
    }
  }

  if (state === "sent") {
    return (
      <div className="border hairline bg-ink-2 p-8">
        <h2 className="display text-[clamp(1.5rem,3vw,2.4rem)]">Brief received.</h2>
        <p className="measure mt-3 text-[0.95rem] leading-relaxed text-bone-dim">
          We read every one. Expect a reply within two working days — and if we are not the right
          studio for this, we will say so and point you somewhere better.
        </p>
        <button
          type="button"
          onClick={() => setState("idle")}
          className="mt-6 text-[0.9rem] text-bone-dim underline underline-offset-4 transition-colors hover:text-bone"
        >
          Send another
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="space-y-8" noValidate={false}>
      <div className="grid gap-8 sm:grid-cols-2">
        <label className="block">
          <span className="text-[0.78rem] text-bone-dim">Your name</span>
          <input name="name" required maxLength={120} autoComplete="name" className={FIELD} placeholder="Your name" />
        </label>
        <label className="block">
          <span className="text-[0.78rem] text-bone-dim">Email</span>
          <input
            name="email"
            type="email"
            required
            maxLength={254}
            autoComplete="email"
            className={FIELD}
            placeholder="you@company.com"
          />
        </label>
        <label className="block">
          <span className="text-[0.78rem] text-bone-dim">Brand or company</span>
          <input name="company" maxLength={160} autoComplete="organization" className={FIELD} placeholder="Optional" />
        </label>
        <label className="block">
          <span className="text-[0.78rem] text-bone-dim">What do you need?</span>
          <select name="need" className={`${FIELD} appearance-none`} defaultValue="">
            <option value="" disabled className="bg-ink">
              Select one
            </option>
            {needs.map((b: string) => (
              <option key={b} value={b} className="bg-ink">
                {b}
              </option>
            ))}
          </select>
        </label>
      </div>

      <label className="block">
        <span className="text-[0.78rem] text-bone-dim">Tell us about it</span>
        <textarea
          name="brief"
          required
          rows={5}
          maxLength={4000}
          className={`${FIELD} resize-none`}
          placeholder="What you are building, who it is for, and where you want it in a year."
        />
      </label>

      {/* Honeypot: hidden from people, irresistible to bots. */}
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden
        className="pointer-events-none absolute left-[-9999px] h-0 w-0 opacity-0"
      />

      <div className="flex flex-wrap items-center gap-6">
        <ActionButton
          label={state === "sending" ? "Sending…" : "Send enquiry"}
          type="submit"
          tone="violet"
          disabled={state === "sending"}
        />
        <a
          href={`mailto:${studio.email}`}
          className="text-[0.9rem] text-bone-dim underline underline-offset-4 transition-colors hover:text-bone"
        >
          or email us directly
        </a>
      </div>

      {/* Errors explain what happened and what to do, in the site's voice. */}
      <p role="status" aria-live="polite" className="min-h-[1.25rem] text-[0.85rem] text-coral">
        {state === "error" ? message : ""}
      </p>
    </form>
  );
}
