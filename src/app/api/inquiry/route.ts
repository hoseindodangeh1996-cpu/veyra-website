import { NextResponse } from "next/server";
import { validateInquiry, type Inquiry } from "@/lib/inquiry";

/**
 * Project inquiry endpoint.
 *
 * NOT CONNECTED TO EMAIL / CRM. It validates the payload and returns
 * `delivered: false`. To deliver inquiries, add an email provider
 * (e.g. SMTP, Resend, Postmark) here and set the API key in .env.local.
 */
export async function POST(req: Request) {
  let body: Partial<Inquiry>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "invalid_json" }, { status: 400 });
  }

  // Honeypot: bots fill hidden fields.
  if ((body as Record<string, unknown>).website) return NextResponse.json({ ok: true, delivered: false });

  const errors = validateInquiry(body);
  if (Object.keys(errors).length) return NextResponse.json({ ok: false, errors }, { status: 422 });

  // TODO(integration): send email / store lead. Until then nothing leaves this server.
  return NextResponse.json({ ok: true, delivered: false });
}
