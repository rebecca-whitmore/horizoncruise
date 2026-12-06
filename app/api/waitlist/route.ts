import { NextResponse } from "next/server";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type WaitlistRequest = {
  email?: unknown;
  website?: unknown;
  source?: unknown;
};

export async function POST(request: Request) {
  let body: WaitlistRequest;

  try {
    body = (await request.json()) as WaitlistRequest;
  } catch {
    return NextResponse.json({ message: "Please enter a valid email address." }, { status: 400 });
  }

  // Quietly accept bot-filled submissions without forwarding them.
  if (typeof body.website === "string" && body.website.trim()) {
    return NextResponse.json({ ok: true });
  }

  const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
  if (!EMAIL_PATTERN.test(email) || email.length > 254) {
    return NextResponse.json({ message: "Please enter a valid email address." }, { status: 400 });
  }

  const webhookUrl = process.env.WAITLIST_WEBHOOK_URL?.trim();
  if (!webhookUrl) {
    return NextResponse.json(
      { message: "The Horizon list is not connected yet. Please try again soon." },
      { status: 503 },
    );
  }

  try {
    const webhookResponse = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email,
        source: typeof body.source === "string" ? body.source : "landing-page",
        submitted_at: new Date().toISOString(),
        consent_text:
          "Inspiring cruise ideas, selected offers and Horizon Cruise news, sent by email. Unsubscribe at any time.",
      }),
      cache: "no-store",
    });

    if (!webhookResponse.ok) {
      throw new Error(`Waitlist service returned ${webhookResponse.status}.`);
    }
  } catch (error) {
    console.error("Could not submit Horizon Cruise waitlist signup:", error);
    return NextResponse.json(
      { message: "We could not add you right now. Please try again shortly." },
      { status: 502 },
    );
  }

  return NextResponse.json({ ok: true });
}
