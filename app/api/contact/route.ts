import { NextResponse } from "next/server";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/**
 * Contact form endpoint. Validates server-side and returns { ok: true }.
 * TODO: forward the lead to your CRM / email (HubSpot, Salesforce, Resend, SES…) — see README.
 */
export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request" }, { status: 400 });
  }
  const str = (k: string) => (typeof body[k] === "string" ? (body[k] as string).trim() : "");
  // Honeypot: bots fill hidden fields; pretend success.
  if (str("website")) return NextResponse.json({ ok: true });

  const errors: Record<string, string> = {};
  if (str("name").length < 2) errors.name = "Name is required";
  if (!EMAIL_RE.test(str("email"))) errors.email = "Valid email is required";
  if (str("message").length < 20) errors.message = "Message must be at least 20 characters";
  if (str("message").length > 5000) errors.message = "Message is too long";
  if (body.consent !== true) errors.consent = "Consent is required";
  if (Object.keys(errors).length) return NextResponse.json({ ok: false, errors }, { status: 422 });

  return NextResponse.json({ ok: true });
}
