import { NextResponse } from "next/server";

export const runtime = "nodejs";

/** ponytail: in-memory window — resets on redeploy and is per-instance.
 *  Swap for Upstash/Redis only if the studio actually gets attacked. */
const hits = new Map<string, number[]>();
const WINDOW_MS = 60_000;
const MAX_PER_WINDOW = 5;

function rateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear(); // crude ceiling on memory growth
  return recent.length > MAX_PER_WINDOW;
}

function clientIp(req: Request) {
  // Only a header the proxy OVERWRITES is trustworthy; x-forwarded-for can be
  // spoofed by the client, so take its rightmost hop.
  const trusted = process.env.TRUSTED_IP_HEADER;
  if (trusted) return req.headers.get(trusted) ?? "unknown";
  const xff = req.headers.get("x-forwarded-for");
  return xff ? xff.split(",").pop()!.trim() : "unknown";
}

const str = (v: unknown, max: number) =>
  typeof v === "string" ? v.trim().slice(0, max) : "";

export async function POST(req: Request) {
  if (rateLimited(clientIp(req))) {
    return NextResponse.json(
      { error: "Too many enquiries from this address. Wait a minute and try again." },
      { status: 429 }
    );
  }

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "That request was malformed." }, { status: 400 });
  }

  // Honeypot filled in means a bot. Accept silently so it does not retry.
  if (str(body.website, 1)) return NextResponse.json({ ok: true });

  const enquiry = {
    name: str(body.name, 120),
    email: str(body.email, 254),
    company: str(body.company, 160),
    budget: str(body.budget, 60),
    brief: str(body.brief, 4000),
  };

  const problems: string[] = [];
  if (!enquiry.name) problems.push("a name");
  // Deliberately permissive: the only real test of an address is delivery.
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(enquiry.email)) problems.push("a valid email");
  if (enquiry.brief.length < 10) problems.push("a few words about the project");

  if (problems.length) {
    return NextResponse.json(
      { error: `We still need ${problems.join(", ")}.` },
      { status: 422 }
    );
  }

  const webhook = process.env.ENQUIRY_WEBHOOK_URL;
  if (!webhook) {
    // No delivery target configured — the client falls back to mailto.
    return NextResponse.json({ error: "No delivery configured." }, { status: 501 });
  }

  try {
    const res = await fetch(webhook, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...enquiry, receivedAt: new Date().toISOString() }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) throw new Error(`webhook ${res.status}`);
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { error: "We could not deliver that. Email us directly and it will reach us." },
      { status: 502 }
    );
  }
}
