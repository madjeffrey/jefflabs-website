import { type NextRequest, NextResponse } from "next/server";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX_EMAIL_LENGTH = 320;
const RESEND_CONTACTS_URL = "https://api.resend.com/contacts";

type SubscribeBody = {
  email?: unknown;
  website?: unknown;
};

type ResendContactPayload = {
  email: string;
  unsubscribed: boolean;
  segments?: Array<{ id: string }>;
};

export async function POST(request: NextRequest) {
  let body: SubscribeBody;
  try {
    body = (await request.json()) as SubscribeBody;
  } catch {
    return NextResponse.json({ error: "Invalid request payload." }, { status: 400 });
  }

  // Silently accept honeypot submissions so automated bots don't pollute the contact list.
  if (typeof body?.website === "string" && body.website.trim().length > 0) {
    return NextResponse.json({ ok: true }, { status: 200 });
  }

  const email = typeof body?.email === "string" ? body.email.trim().toLowerCase() : "";
  if (!email || email.length > MAX_EMAIL_LENGTH || !EMAIL_PATTERN.test(email)) {
    return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY?.trim();
  if (!apiKey) {
    console.error("RESEND_API_KEY environment variable is not set");
    return NextResponse.json(
      { error: "Newsletter signup is not configured yet." },
      { status: 503 },
    );
  }

  const segmentId = (process.env.RESEND_SEGMENT_ID ?? process.env.RESEND_AUDIENCE_ID)?.trim();
  const payload: ResendContactPayload = {
    email,
    unsubscribed: false,
    ...(segmentId ? { segments: [{ id: segmentId }] } : {}),
  };

  try {
    const resendRes = await fetch(RESEND_CONTACTS_URL, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    if (resendRes.ok) {
      return NextResponse.json({ ok: true }, { status: 200 });
    }

    const detail = await resendRes.text().catch(() => "");
    console.error(`Resend contact creation failed (${resendRes.status}):`, detail);

    if (resendRes.status === 400 || resendRes.status === 422) {
      return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
    }

    if (resendRes.status === 429) {
      return NextResponse.json(
        { error: "Too many requests. Please try again in a moment." },
        { status: 429 },
      );
    }

    return NextResponse.json({ error: "Something went wrong. Please try again." }, { status: 502 });
  } catch (err) {
    console.error("Failed to reach Resend API:", err);
    return NextResponse.json({ error: "Something went wrong. Please try again." }, { status: 502 });
  }
}
