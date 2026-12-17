import { NextResponse } from "next/server";
import { Resend } from "resend";

export async function POST(request: Request) {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_EMAIL;

  if (!apiKey || !to) {
    return NextResponse.json(
      { error: "Email is not configured." },
      { status: 500 },
    );
  }

  let body: { message?: unknown; extra?: unknown };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const message = typeof body.message === "string" ? body.message.trim() : "";
  const extra = typeof body.extra === "string" ? body.extra.trim() : "";

  if (!message || message.length > 5000 || extra.length > 3000) {
    return NextResponse.json({ error: "Please write a message." }, { status: 400 });
  }

  const resend = new Resend(apiKey);
  const from = process.env.RESEND_FROM_EMAIL ?? "Nita <onboarding@resend.dev>";

  const { error } = await resend.emails.send({
    from,
    to,
    subject: "A new message from Nita's page",
    text: extra
      ? `${message}\n\n---\nAdditional thoughts:\n${extra}`
      : message,
  });

  if (error) {
    console.error("Resend email send failed:", error.name, error.message);
    return NextResponse.json({ error: "Unable to send message." }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
