// src/app/api/contact/route.ts
import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";
import { normaliseEmail } from "@/lib/emailCompliance";
import { quizSegmentId } from "@/lib/quizContacts";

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

// Where enquiries are delivered. CONTACT_TO_EMAIL is set in the Vercel
// project settings (Production and Preview) to the Workspace inbox that
// receives Book a conversation enquiries. This address is never published
// on the site.
const CONTACT_TO_EMAIL = process.env.CONTACT_TO_EMAIL?.trim();
const FROM_EMAIL = "Briden Advisory <noreply@bridenadvisory.com>";

// Subject line, for example "Book a conversation: Fix a Leak from Jane Smith
// (Acme Plumbing)". The tier is the part of the form option before the colon.
const TIER_NAMES = ["Fix a Leak", "The Digital Arm", "One Front Door"];

function buildSubject(name: string, business: string, helpWith: string): string {
  const tier = TIER_NAMES.find((t) => helpWith.startsWith(t));
  return `Book a conversation${tier ? `: ${tier}` : ""} from ${name}${
    business ? ` (${business})` : ""
  }`;
}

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

    if (!CONTACT_TO_EMAIL) {
      console.error("Contact email not sent: CONTACT_TO_EMAIL is not configured");
      return NextResponse.json(
        { error: "Something went wrong sending your message." },
        { status: 500 }
      );
    }

    const resend = getResend();

    const { error } = await resend.emails.send({
      from: FROM_EMAIL,
      to: CONTACT_TO_EMAIL,
      replyTo: email,
      subject: buildSubject(name, business, helpWith),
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

    // Someone who books stops getting quiz email: take them out of the quiz
    // segment so the one follow-up is not sent. Best effort, never blocks.
    try {
      const segmentId = await quizSegmentId(resend);
      if (segmentId) {
        const removed = await resend.contacts.segments.remove({ email: normaliseEmail(email), segmentId });
        if (removed.error && removed.error.statusCode !== 404) console.error("Quiz segment removal failed:", removed.error);
      }
    } catch (e) {
      console.error("Quiz segment removal error:", e);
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
