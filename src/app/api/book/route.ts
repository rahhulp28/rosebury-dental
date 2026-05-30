import { Resend } from "resend";

// ─────────────────────────────────────────────────────────────
//  Where appointment requests are emailed.
//
//  During the pitch, these go to the developer's inbox. To hand the
//  site over to the clinic, simply change BOOKING_TO_EMAIL in your
//  environment (.env.local or your host's dashboard) — no code change.
// ─────────────────────────────────────────────────────────────
const TO_EMAIL = process.env.BOOKING_TO_EMAIL || "pandeyrahul91412@gmail.com";

// "From" address. With a free Resend account you can use the shared
// onboarding sender below for testing (it can only deliver to the email
// you signed up with). For production, verify the clinic's domain in
// Resend and set BOOKING_FROM_EMAIL to e.g. "Rosebury Square <book@theirdomain.com>".
const FROM_EMAIL =
  process.env.BOOKING_FROM_EMAIL ||
  "Rosebury Square Dental <onboarding@resend.dev>";

type Payload = {
  name?: string;
  phone?: string;
  email?: string;
  service?: string;
  message?: string;
};

function escapeHtml(str: string) {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export async function POST(req: Request) {
  let body: Payload;
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: "Invalid request." }, { status: 400 });
  }

  const name = (body.name || "").trim();
  const phone = (body.phone || "").trim();
  const email = (body.email || "").trim();
  const service = (body.service || "").trim();
  const message = (body.message || "").trim();

  if (!name || !phone) {
    return Response.json(
      { error: "Please provide at least your name and phone number." },
      { status: 400 }
    );
  }

  const lines = [
    `Name:    ${name}`,
    `Phone:   ${phone}`,
    `Email:   ${email || "—"}`,
    `Service: ${service || "—"}`,
    "",
    "Message:",
    message || "—",
  ].join("\n");

  const html = `
    <div style="font-family:Arial,Helvetica,sans-serif;max-width:560px;margin:0 auto">
      <h2 style="color:#1E3A5F;margin:0 0 4px">New Appointment Request</h2>
      <p style="color:#6b7280;margin:0 0 20px;font-size:13px">Rosebury Square Dental Place — website booking form</p>
      <table style="width:100%;border-collapse:collapse;font-size:14px">
        <tr><td style="padding:8px 0;color:#6b7280;width:90px">Name</td><td style="padding:8px 0;color:#111;font-weight:600">${escapeHtml(name)}</td></tr>
        <tr><td style="padding:8px 0;color:#6b7280">Phone</td><td style="padding:8px 0;color:#111;font-weight:600"><a href="tel:${escapeHtml(phone)}" style="color:#1E7A91">${escapeHtml(phone)}</a></td></tr>
        <tr><td style="padding:8px 0;color:#6b7280">Email</td><td style="padding:8px 0;color:#111">${email ? `<a href="mailto:${escapeHtml(email)}" style="color:#1E7A91">${escapeHtml(email)}</a>` : "—"}</td></tr>
        <tr><td style="padding:8px 0;color:#6b7280">Service</td><td style="padding:8px 0;color:#111">${escapeHtml(service) || "—"}</td></tr>
      </table>
      ${message ? `<div style="margin-top:16px"><p style="color:#6b7280;font-size:13px;margin:0 0 4px">Message</p><p style="color:#111;font-size:14px;background:#f5f2ec;padding:12px 14px;border-radius:8px;margin:0">${escapeHtml(message).replace(/\n/g, "<br>")}</p></div>` : ""}
      <p style="margin-top:24px;color:#9ca3af;font-size:12px">Reply directly to this email to contact the patient${email ? " at " + escapeHtml(email) : ""}.</p>
    </div>`;

  const apiKey = process.env.RESEND_API_KEY;

  // No API key configured yet → "demo mode". The form still succeeds so the
  // flow can be demonstrated; the submission is logged to the server console.
  if (!apiKey) {
    console.warn(
      "[/api/book] RESEND_API_KEY not set — submission NOT emailed. Details:\n" +
        lines
    );
    return Response.json({ ok: true, demo: true });
  }

  try {
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from: FROM_EMAIL,
      to: TO_EMAIL,
      replyTo: email || undefined,
      subject: `New appointment request — ${name}`,
      text: lines,
      html,
    });

    if (error) {
      console.error("[/api/book] Resend error:", error);
      return Response.json(
        { error: "We couldn't send your request. Please call us instead." },
        { status: 502 }
      );
    }

    return Response.json({ ok: true });
  } catch (err) {
    console.error("[/api/book] Unexpected error:", err);
    return Response.json(
      { error: "Something went wrong. Please call us instead." },
      { status: 500 }
    );
  }
}
