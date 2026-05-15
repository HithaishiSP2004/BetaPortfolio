import { headers } from "next/headers";
import { NextResponse } from "next/server";

import { checkContactRateLimit } from "@/lib/contact/rate-limit";
import { saveContactSubmission } from "@/lib/firebase/admin";

export const runtime = "nodejs";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function honeypotFilled(body: unknown): boolean {
  if (!body || typeof body !== "object") return false;
  const v = (body as Record<string, unknown>)._website;
  if (typeof v !== "string") return false;
  return v.trim().length > 0;
}

function validate(body: unknown): {
  ok: true;
  data: { name: string; email: string; subject: string; message: string };
} | { ok: false; error: string } {
  if (!body || typeof body !== "object") {
    return { ok: false, error: "Invalid payload" };
  }
  const o = body as Record<string, unknown>;
  const name = typeof o.name === "string" ? o.name.trim() : "";
  const email = typeof o.email === "string" ? o.email.trim() : "";
  const subject =
    typeof o.subject === "string" ? o.subject.trim().slice(0, 200) : "";
  const message = typeof o.message === "string" ? o.message.trim() : "";

  if (!name || name.length > 120) {
    return { ok: false, error: "Name must be 1–120 characters." };
  }
  if (!email || email.length > 254 || !EMAIL_RE.test(email)) {
    return { ok: false, error: "Enter a valid email address." };
  }
  if (message.length < 10 || message.length > 5000) {
    return { ok: false, error: "Message must be 10–5000 characters." };
  }
  return { ok: true, data: { name, email, subject, message } };
}

export async function POST(req: Request) {
  let json: unknown;
  try {
    json = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON" }, { status: 400 });
  }

  if (honeypotFilled(json)) {
    return NextResponse.json({ ok: true, stored: true });
  }

  const parsed = validate(json);
  if (!parsed.ok) {
    return NextResponse.json({ ok: false, error: parsed.error }, { status: 400 });
  }

  const h = await headers();
  const xf = h.get("x-forwarded-for");
  const ip =
    xf?.split(",")[0]?.trim() ?? h.get("x-real-ip")?.trim() ?? "unknown";

  if (!checkContactRateLimit(ip)) {
    return NextResponse.json(
      { ok: false, error: "Too many submissions. Try again later." },
      { status: 429 }
    );
  }

  try {
    const result = await saveContactSubmission({
      name: parsed.data.name,
      email: parsed.data.email,
      subject: parsed.data.subject,
      message: parsed.data.message,
      meta: {
        ip,
        userAgent: h.get("user-agent"),
      },
    });

    return NextResponse.json(result);
  } catch (e) {
    console.error("[contact]", e);
    return NextResponse.json(
      {
        ok: false,
        error: "Could not store your message. Email directly or try again.",
      },
      { status: 500 }
    );
  }
}
