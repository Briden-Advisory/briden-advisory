// src/app/api/contact/route.ts
import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";

// Lazy-initialize the Resend client so the build does not require the API key
let _resend: Resend | null = null;

function getResend(): Resend {
  if (!_resend) {
    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey) {
      throw new Error("RESEND_API_KEY is not configured");
    }
    _resend = new Resend(apiKey);
  }
  return _resend;
}

// Where enquiries are delivered. Set CONTACT_TO_EMAIL in the Vercel
// project settings to change the destination; the default matches the
// production CONTACT_TO_EMAIL variable. This address is never published
// on the site.
const CONTACT_TO_EMAIL = process.env.CONTACT_TO_EMAIL || "cbriden@gmail.com";
const FROM_EMAIL = "Briden Advisory <noreply@bridenadvisory.com>";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function clean(value: unknown, maxLength: number): string {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, maxLength);
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const name = clean(body.name, 120);
    const email = clean(body.email, 200);
    const phone = clean(body.phone, 40);
    const business = clean(body.business, 200);
    const helpWith = clean(body.helpWith, 80);
    const message = clean(body.message, 5000);
    const wantsCall = body.wantsCall === true;

    if (!name || !EMAIL_REGEX.test(email)) {
      return NextResponse.json(
        { error: "Please include your name and a valid email address." },
        { status: 400 }
      );
    }

    const resend = getResend();

    const { error } = await resend.emails.send({
      from: FROM_EMAIL,
      to: CONTACT_TO_EMAIL,
      replyTo: email,
      subject: `New enquiry from ${name}${business ? ` (${business})` : ""}: ${helpWith || "General"}`,
      text: [
        `Name: ${name}`,
        `Email: ${email}`,
        phone ? `Phone: ${phone}` : null,
        business ? `Business: ${business}` : null,
        `Needs help with: ${helpWith || "Not specified"}`,
        `Would like a short call: ${wantsCall ? "Yes" : "No"}`,
        "",
        message || "No message provided.",
      ]
        .filter(Boolean)
        .join("\n"),
    });

    if (error) {
      console.error("Contact email send error:", error);
      return NextResponse.json(
        { error: "Your message could not be sent just now." },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("Contact API error:", err);
    return NextResponse.json(
      { error: "Something went wrong sending your message." },
      { status: 500 }
    );
  }
}
