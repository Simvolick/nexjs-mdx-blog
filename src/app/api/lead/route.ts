import { NextResponse } from "next/server";

const fields = ["goal", "name", "email", "store", "spend", "problem", "source"] as const;

/** Forwards an enquiry to LEAD_WEBHOOK_URL (Zapier, Make, a CRM). Nothing is stored or logged here. */
export async function POST(request: Request) {
  const body: unknown = await request.json().catch(() => null);
  if (!body || typeof body !== "object") {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
  const input = body as Record<string, unknown>;
  // People never see this field, so only a bot fills it in.
  if (input.website) return NextResponse.json({ saved: true });

  const lead = Object.fromEntries(
    fields.map((field) => [field, String(input[field] ?? "").trim().slice(0, 1500)]),
  );
  if (!lead.name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(lead.email)) {
    return NextResponse.json({ error: "Please add your name and a valid email." }, { status: 400 });
  }

  const webhook = process.env.LEAD_WEBHOOK_URL;
  if (!webhook) return NextResponse.json({ saved: false }, { status: 503 });

  const delivered = await fetch(webhook, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ ...lead, receivedAt: new Date().toISOString() }),
    signal: AbortSignal.timeout(8000),
  }).then((response) => response.ok, () => false);

  return NextResponse.json({ saved: delivered }, { status: delivered ? 200 : 502 });
}
