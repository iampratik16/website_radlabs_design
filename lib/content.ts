/**
 * Every word and asset reference on the site lives here.
 * Components read from this file; they never hardcode copy.
 *
 * Project outcomes are deliberately qualitative. RadLabs publishes no
 * performance metrics for these clients, and these are real businesses —
 * so nothing here claims a number that was not given to us.
 */

export type Wavelength = "violet" | "teal" | "coral" | "bronze";

/** Hex per wavelength, for JS that cannot cheaply read a CSS variable. */
export const SPECTRUM: Record<Wavelength, string> = {
  violet: "#8B6BFF",
  teal: "#3BE8E0",
  coral: "#FF6B52",
  bronze: "#E0A93F",
};

/** The same hues, darkened to read on the light Featured Work band. */
export const SPECTRUM_ON_LIGHT: Record<Wavelength, string> = {
  violet: "#5A3CE0",
  teal: "#0C6F6A",
  coral: "#C4402D",
  bronze: "#8A6514",
};

export const studio = {
  name: "RadLabs Design",
  wordmark: "RADLABS",
  /** The script lockup — the signature mark, used in the nav and intro. */
  logo: "Radlabs.",
  entity: "RadLabs Technologies Pvt Ltd",
  tagline: "Unmistakably creative. Technologically sharp. Results that convert.",
  email: "design@radlabs.com",
  location: "Delhi · London · Bangalore",
  timezone: "Asia/Kolkata",
  socials: [
    { label: "Instagram", href: "https://instagram.com" },
    { label: "LinkedIn", href: "https://linkedin.com" },
    { label: "Behance", href: "https://behance.net" },
  ],
};

export const nav = [
  { label: "Work", href: "/work" },
  { label: "Services", href: "/services" },
  { label: "Studio", href: "/studio" },
  { label: "Contact", href: "/contact" },
];

export const hero = {
  lines: ["Your brand,", "unboxed.", "Unfiltered.", "Unforgettable."],
  lede: "Unmistakably creative. Technologically sharp. Results that convert.",
  value:
    "Branding, websites, AI-powered growth marketing and merchandise. One senior team builds every part, so your brand holds together wherever it shows up.",
  cta: { label: "Start a project", href: "/contact" },
  secondary: { label: "See our work", href: "/work" },
};

export type Service = {
  slug: string;
  title: string;
  /** Short label for compact places like the footer and homepage rows. */
  short: string;
  wavelength: Wavelength;
  promise: string;
  body: string;
  deliverables: string[];
  media: string;
  poster: string;
};

export const services: Service[] = [
  {
    slug: "branding",
    title: "Branding",
    short: "Branding",
    wavelength: "violet",
    promise: "An identity that survives contact with fifty people.",
    body: "Naming, identity and the rules that keep it intact once fifty people are using it. Built as a working system, not a PDF that gets ignored by the third campaign.",
    deliverables: [
      "Positioning and naming",
      "Identity and art direction",
      "Typography and design systems",
      "Guidelines and asset libraries",
    ],
    media: "/media/svc-brand.mp4",
    poster: "/media/svc-brand.jpg",
  },
  {
    slug: "websites",
    title: "Website development",
    short: "Websites",
    wavelength: "teal",
    promise: "Built to feel expensive on a three-year-old phone.",
    body: "Bespoke, fast, and premium on any device. Design, build and CMS in one place, so nothing is lost translating a layout into code.",
    deliverables: [
      "Brand and e-commerce sites",
      "Headless CMS and Shopify",
      "Performance and Core Web Vitals",
      "SEO, AEO and GEO",
      "Motion and art direction",
    ],
    media: "/media/svc-web.mp4",
    poster: "/media/svc-web.jpg",
  },
  {
    slug: "growth",
    title: "AI-powered growth marketing",
    short: "Growth marketing",
    wavelength: "coral",
    promise: "Paid media run on signal, not spray.",
    body: "Models that find the people most likely to buy, and creative that earns their attention once found. Instrumented properly, read honestly.",
    deliverables: [
      "Audience modelling",
      "Paid social and search",
      "Creative testing at volume",
      "Lead qualification and attribution",
    ],
    media: "/media/svc-growth.mp4",
    poster: "/media/svc-growth.jpg",
  },
  {
    slug: "merchandise",
    title: "Merchandise & packaging",
    short: "Merchandise",
    wavelength: "bronze",
    promise: "Objects people keep.",
    body: "We design the piece, source the mill or workshop, approve the sample and manage the run — including the box it arrives in.",
    deliverables: [
      "Product and packaging design",
      "Material and finish sourcing",
      "Sampling and quality control",
      "Gifting and limited runs",
    ],
    media: "/media/svc-merch.mp4",
    poster: "/media/svc-merch.jpg",
  },
];

export const DISCIPLINE_LABEL = {
  web: "Website development",
  brand: "Branding and digital marketing",
  seo: "SEO, AEO and GEO",
} as const;

export type Discipline = keyof typeof DISCIPLINE_LABEL;

export type Project = {
  slug: string;
  client: string;
  domain: string;
  url: string;
  sector: string;
  wavelength: Wavelength;
  disciplines: Discipline[];
  summary: string;
  /** The line the client's own site is built around. Quoted, not written by us. */
  line: string;
  challenge: string;
  solution: string;
  outcome: string;
  build: string[];
  media: string;
  poster: string;
};

export const projects: Project[] = [
  {
    slug: "chigwell-marquees",
    client: "The Chigwell Marquees",
    domain: "thechigwellmarquees.com",
    url: "https://thechigwellmarquees.com/",
    sector: "Weddings and events, Essex",
    wavelength: "teal",
    disciplines: ["web"],
    summary:
      "Forty-two acres sold the way the place is actually experienced — wide, quiet, and photographed in good light.",
    line: "A remarkable setting for unforgettable occasions.",
    challenge:
      "Chigwell Hall holds weddings and corporate events across forty-two acres of grounds. A venue is chosen on a feeling and only then checked against a capacity table, so the site had to carry the setting before it carried any information.",
    solution:
      "We built the site around the photography rather than around a menu. Venues and occasions share one template, so the team adds a new space without a developer, and a viewing enquiry sits at the end of every route through the site.",
    outcome:
      "The home page opens on the grounds at full width and reaches a viewing enquiry in one tap from any screen. Estate photography is served at the size each device can actually use, so the opening frame arrives quickly on a phone on a train.",
    build: ["Site design and build", "Venue and occasion templates", "Gallery and viewing enquiries"],
    media: "/media/work-chigwell.mp4",
    poster: "/media/work-chigwell.jpg",
  },
  {
    slug: "pink-tree-media",
    client: "Pink Tree Media",
    domain: "pinktreemedia.com",
    url: "https://pinktreemedia.com/",
    sector: "Marketing consultancy",
    wavelength: "violet",
    disciplines: ["web"],
    summary: "A consultancy with nothing to photograph, so the typography does the arguing.",
    line: "One partner. Every part of your marketing.",
    challenge:
      "A marketing consultancy sells judgement, not a product. There was no catalogue to shoot and no premises to show, which left type, pace and restraint to carry the credibility.",
    solution:
      "An editorial type system doing the job photography usually does: a Didone display face set large enough to show its contrast, measures held under seventy characters, and a case study framework the team can extend themselves.",
    outcome:
      "The site reads as a point of view rather than a service list. Adding a case study is a content job, not a development one.",
    build: ["Editorial type system", "Case study framework", "Site design and build"],
    media: "/media/work-pinktree.mp4",
    poster: "/media/work-pinktree.jpg",
  },
  {
    slug: "swifty-beats",
    client: "Swifty Beats",
    domain: "swiftybeats.com",
    url: "https://swiftybeats.com/",
    sector: "Music — producer and DJ",
    wavelength: "coral",
    disciplines: ["web"],
    summary: "One enormous word, a fabric texture behind it, and somewhere to press play.",
    line: "Turn it up a little.",
    challenge:
      "An Asian house producer and DJ needed a single place for bookings and press to land — one that sounded like the music rather than reading like a profile page.",
    solution:
      "One display word at viewport scale over a fabric texture, with listening links and booking enquiries never more than a tap from wherever you are on the page.",
    outcome:
      "Bookings and press arrive in one place, and the page sounds like the act before it says anything about them.",
    build: ["Site design and build", "Listening links", "Booking enquiries"],
    media: "/media/work-swifty.mp4",
    poster: "/media/work-swifty.jpg",
  },
  {
    slug: "beam-global",
    client: "Beam Global Services",
    domain: "beamglobalservices.com",
    url: "https://beamglobalservices.com/",
    sector: "Governance, risk and compliance",
    wavelength: "teal",
    disciplines: ["web", "seo"],
    summary:
      "A compliance consultancy made legible, then made findable — by search engines and by the models people now ask instead.",
    line: "Empowering your GRC investments.",
    challenge:
      "In governance, risk and compliance the buyer researches for weeks before making contact. The site had to answer questions at depth, and be the source that answers them when the question is put to an AI instead of a search box.",
    solution:
      "A site architecture built for research rather than for a brochure: an insights hub, case studies, and a service page for each discipline, with structured data, entity definition and citable source pages.",
    outcome:
      "A buyer three weeks into their research finds answers at the depth they are working at, and the site is written to be the thing quoted back when the question is asked of a model.",
    build: ["Research-led architecture", "Insights hub", "Structured data and entity definition", "AEO and GEO"],
    media: "/media/work-beam.mp4",
    poster: "/media/work-beam.jpg",
  },
  {
    slug: "neo-eco-cleaning",
    client: "Neo Eco Cleaning",
    domain: "neoecocleaning.co.uk",
    url: "https://neoecocleaning.co.uk/",
    sector: "Block and communal cleaning, London",
    wavelength: "violet",
    disciplines: ["brand", "web", "seo"],
    summary:
      "Identity, site and search for a block cleaning firm whose buyer is a property manager with a complaint already in their inbox.",
    line: "Communal areas that make your block shine.",
    challenge:
      "Neo Eco cleans communal areas for managing agents and freeholders across North and Central London. The person buying is mid-problem and wants a quote, not a brochure, so every route through the site is judged on how fast it ends.",
    solution:
      "Identity first, then a site where every route is short. Services and service areas are separate cross-linked pages, so a search for one borough lands on something written for that borough, with technical SEO underneath and monthly marketing on top.",
    outcome:
      "A property manager reaches a quote or a phone call from any screen, and a borough search lands on a page written for that borough rather than a generic service page.",
    build: ["Brand identity and guidelines", "Site design and build", "Service and area pages", "Monthly digital marketing"],
    media: "/media/work-neoeco.mp4",
    poster: "/media/work-neoeco.jpg",
  },
  {
    slug: "bassi-clothing",
    client: "Bassi Clothing",
    domain: "bassiclothing.in",
    url: "https://bassiclothing.in/",
    sector: "Knitwear manufacturing, Ludhiana",
    wavelength: "bronze",
    disciplines: ["brand", "web"],
    summary: "Three decades of knitwear repositioned from supplier to manufacturing partner.",
    line: "Partners in apparel, leaders in quality.",
    challenge:
      "A knitwear manufacturer working since 1992, selling to apparel brands who were buying on price alone. The work was to move the conversation onto capability, material and quality control.",
    solution:
      "A reposition from supplier to manufacturing partner: an identity with three decades in it, and a site that leads on capability, material and quality control rather than on price.",
    outcome:
      "Capability and process have pages of their own, so the first conversation starts on what the factory can do rather than on what it charges.",
    build: ["Repositioning", "Brand identity", "Capability and process pages", "Site design and build"],
    media: "/media/work-bassi.mp4",
    poster: "/media/work-bassi.jpg",
  },
];

export const process = [
  {
    step: "Listen",
    body: "A week of questions. Who buys, what they compare you to, and where the brand leaks today. We write it down and agree on it before anyone opens a design file.",
    detail: ["Goals and audience", "Competitor review", "Positioning agreed"],
  },
  {
    step: "Build",
    body: "Identity, site, campaigns and product in overlapping passes rather than a relay. You see real work every week, not a reveal at the end.",
    detail: ["Identity and art direction", "Website and campaigns", "Product and packaging"],
  },
  {
    step: "Run",
    body: "Launch is the start of the useful data. We keep the media, the content and the site moving against what the numbers show.",
    detail: ["Media and content", "Experiments", "Reporting you trust"],
  },
];

export const capabilities = [
  "Positioning",
  "Naming",
  "Identity systems",
  "Art direction",
  "Typography",
  "Packaging",
  "Motion",
  "Next.js",
  "Headless CMS",
  "Shopify",
  "Core Web Vitals",
  "SEO, AEO & GEO",
  "Audience modelling",
  "Paid social",
  "Creative testing",
  "Sampling",
  "Production",
];

export const studioPage = {
  lead: "RadLabs Design is the design arm of RadLabs. We build the identity, the site, the campaigns and the physical objects that carry a name out of the room.",
  body: [
    "We are deliberately small. The people in the first call are the people who open the design file — there is no account layer between you and the work, and nothing gets relayed through someone who was not in the room when it was decided.",
    "Most clients arrive for one thing and end up using more, because a brand only holds together when the same people build every part of it. A site built by people who did not write the brand guidelines will drift from them inside a year.",
    "We would rather do four things for one client than one thing for four. It is a narrower practice on purpose, and it is the reason the work holds together.",
  ],
  stats: [
    { value: "4", label: "Disciplines, one senior team" },
    { value: "6", label: "Live client sites" },
    { value: "3", label: "Studios: Delhi, London, Bangalore" },
    { value: "2 days", label: "We reply to every enquiry" },
  ],
  principles: [
    {
      title: "No account layer",
      body: "You talk to the people doing the work, from the first call to the last file. Nobody translates your brief for someone else to misread.",
    },
    {
      title: "Real work every week",
      body: "No big reveal at the end. You see the actual thing as it is made, so the expensive surprises happen while they are still cheap.",
    },
    {
      title: "Built to be handed over",
      body: "Guidelines, asset libraries and a CMS your team can run. If you cannot keep it going without us, we built the wrong thing.",
    },
  ],
};

export const faq = [
  {
    q: "Do you only design websites, or the whole brand?",
    a: "The whole brand. Most clients come for one thing and end up using more, because a brand only holds together when the same people build every part of it.",
  },
  {
    q: "Who do you work with?",
    a: "Ambitious brands of every size, from new businesses finding their footing to established companies ready for their next chapter.",
  },
  {
    q: "How long does a project take?",
    a: "It depends on scope. We agree a clear plan after the first call, and you see real work every week, not a big reveal at the end.",
  },
  {
    q: "Do you offer ongoing support?",
    a: "Yes. After launch we can keep the site, content and campaigns moving month to month, against what the numbers show.",
  },
  {
    q: "Where are you based?",
    a: "Delhi, London and Bangalore. We work with clients wherever they are.",
  },
];

export const cta = {
  headline: "Bring the brief. We'll bring the craft.",
  body: "Tell us what you are building and who it is for. We reply within two working days, and we will tell you honestly if we are the right studio.",
  action: { label: "Start a project", href: "/contact" },
};

export const workPage = {
  headline: ["Our clients do", "brilliant things."],
  lede: "We just help the world notice. Identities, websites and campaigns, each built around the one thing that makes the client worth choosing.",
};

export const needs = [
  "Not sure yet",
  "Branding",
  "Website development",
  "AI-powered growth marketing",
  "Merchandise & packaging",
  "More than one of these",
];
