import { NextRequest, NextResponse } from 'next/server';

interface ContactPayload {
  name: string;
  email: string;
  phone?: string;
  interest: string;
  destination?: string;
  message: string;
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export async function POST(req: NextRequest): Promise<NextResponse> {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: 'Invalid JSON' }, { status: 400 });
  }

  const { name, email, interest, message } = body as ContactPayload;

  if (!name || typeof name !== 'string' || name.trim().length < 2) {
    return NextResponse.json({ ok: false, error: 'Invalid name' }, { status: 400 });
  }
  if (!email || !isValidEmail(email)) {
    return NextResponse.json({ ok: false, error: 'Invalid email' }, { status: 400 });
  }
  if (!interest || typeof interest !== 'string') {
    return NextResponse.json({ ok: false, error: 'Interest is required' }, { status: 400 });
  }
  if (!message || typeof message !== 'string' || message.trim().length < 10) {
    return NextResponse.json({ ok: false, error: 'Message is too short' }, { status: 400 });
  }

  /*
   * TODO: Wire up email delivery here.
   * Option A — Resend:
   *   import { Resend } from 'resend';
   *   const resend = new Resend(process.env.RESEND_API_KEY);
   *   await resend.emails.send({
   *     from: 'noreply@avivaconsultants.com',
   *     to: process.env.CONTACT_TO_EMAIL!,
   *     subject: `New enquiry from ${name}`,
   *     text: `Name: ${name}\nEmail: ${email}\nInterest: ${interest}\n\n${message}`,
   *   });
   *
   * Option B — Formspree / other webhook:
   *   await fetch(process.env.FORMSPREE_ENDPOINT!, {
   *     method: 'POST',
   *     headers: { 'Content-Type': 'application/json' },
   *     body: JSON.stringify({ name, email, interest, message }),
   *   });
   */

  return NextResponse.json({ ok: true }, { status: 200 });
}
