# RadLabs — studio site

Next.js 15 (App Router) · TypeScript · Tailwind v4 · Framer Motion · Lenis

```bash
npm install
npm run dev     # http://localhost:4000
```

## Design system — "Spectrograph"

Deep violet-ink ground, bone type, four wavelengths — one per discipline, so the page is
coloured by *which signal you are reading* rather than by one accent.

The generated imagery is high-key on purpose: each clip reads as a lit panel against the
ink rather than another dark rectangle. The pictures are the light source, which keeps the
dark theme from closing in.

| Token | Hex | Role |
|---|---|---|
| `ink` | `#0E0A18` | base — deep violet-ink |
| `ink-2` | `#17102A` | raised band (`.inkwell`, Manifesto) |
| `chalk` | `#EFEEF6` | the light band (`.chalk`, Featured Work) |
| `chalk-ink` | `#15121F` | text on the light band |
| `bone` | `#EDE9F2` | primary text |
| `bone-dim` | `#9C93B0` | secondary text |
| `violet` | `#8B6BFF` | Branding |
| `teal` | `#3BE8E0` | Website development |
| `coral` | `#FF6B52` | Growth marketing |
| `bronze` | `#E0A93F` | Merchandise & packaging |


Every accent is tuned to read **as text on ink**, not only as a fill. The light band has
its own set in `SPECTRUM_ON_LIGHT` — the same hues darkened, because a value that reads on
ink washes out on chalk.

**Featured Work is a light island inside the dark page.** Its headline is set light-weight
(`font-[350]`) rather than the page's usual 800: the inversion is already loud enough.
`<Media ground="chalk">` switches the fallback field to match, so a missing clip never
shows a dark block on the light ground.

Type: **Bricolage Grotesque** (display, variable `wdth` axis) + **Geist** (body).
The display reveal animates `font-stretch` from condensed to wide, so the type
treatment itself carries the motion.

Tokens live in `app/globals.css` under `@theme` — Tailwind v4 is configured in CSS,
there is no `tailwind.config.js`.

## Editing content

**All copy and asset references live in `lib/content.ts`.** Components read from it and
never hardcode strings. Add a project to the `projects` array and its case-study page at
`/work/<slug>` is generated automatically.

Copy is taken from radlabs.design and the Vercel site. **Project outcomes are deliberately
qualitative** — these are real, named clients and RadLabs publishes no performance metrics
for them, so nothing here claims a number that was not supplied. If real figures arrive,
add a `metrics` field rather than inventing one.

## Media

`public/media/*.mp4` + matching `.jpg` posters. Clips were generated as still frames with
Vertex AI (`gemini-3-pro-image`, falling back to `gemini-3.1-flash-image`) and composited
into looping video with ffmpeg —
drift via a time-based crop, crossfaded between frames. Veo is not on this project's
model allowlist, so no video model is called.

`<Media>` degrades in three steps: **clip → poster → tinted field** in the subject's
wavelength. Nothing in the layout depends on a file existing. Offscreen clips are paused
via `IntersectionObserver`.

To regenerate, edit the `CLIPS` prompts and re-run the generator (kept outside the repo).

## Motion

- `Preloader` — spectrograph readout, four bands collapsing into the hero's rule. Once per
  session via `sessionStorage`.
- `SmoothScroll` — Lenis; not booted at all under `prefers-reduced-motion`.
- `Reveal` — `RevealLines`, `RevealWords`, `Rise`, `SpectrumRule`.
- `Magnetic` / `ActionButton` — pointer-driven lean, degrades for keyboard.
- `Cursor` — ring that widens and takes the hovered element's wavelength. Opt in per
  element with `data-cursor-label` and `data-cursor-tint`. Fine pointers only.
- `SelectedWork` — a plain vertical list. No scroll hijacking: deliberately not a
  horizontal rail, and each row gets one quiet entrance.

Every component checks `useReducedMotion()`.

## Enquiry form

`POST /api/enquiry` validates, rate-limits (5/min/IP, in-memory) and filters a honeypot.

- `ENQUIRY_WEBHOOK_URL` — set it and enquiries POST there as JSON.
- Unset → the route returns **501** and the form falls back to the visitor's mail client,
  so an enquiry is never silently lost.
- `TRUSTED_IP_HEADER` — the header your proxy *overwrites* (`x-real-ip`,
  `cf-connecting-ip`). Unset falls back to the rightmost `x-forwarded-for` hop.

## Note on dependencies

`package.json` pins `magic-string` to `0.30.21` via `overrides`. Tailwind v4 pulls
`magic-string@1.5.0`, which is ESM-only and breaks Next's CommonJS require-hook at build
time. Remove the override once Next can `require()` it.
