// /api/unsubscribe: the unsubscribe link in quiz prospect emails.
//   GET  -> sends the visitor to the /unsubscribe confirm page (mail link
//           scanners follow GETs, so a GET never unsubscribes on its own).
//   POST -> unsubscribes. Handles both RFC 8058 one-click posts from mail
//           apps (List-Unsubscribe=One-Click) and the confirm page's form.
// Links are HMAC-signed per address (see src/lib/emailCompliance.ts). The
// unsubscribe is recorded on the Resend contact, and Chris gets a notice
// email so it is honoured even if Resend refuses the update.
import { NextRequest, NextResponse } from "next/server";
import { normaliseEmail, verifyUnsubscribeToken } from "@/lib/emailCompliance";
import { markUnsubscribed, withRetry } from "@/lib/quizContacts";
import { FROM_EMAIL, contactToEmail, getResend } from "@/lib/quizServer";

export const dynamic = "force-dynamic";

function pageUrl(request: NextRequest, params: Record<string, string>) {
  const url = new URL("/unsubscribe", request.nextUrl.origin);
  for (const [k, v] of Object.entries(params)) url.searchParams.set(k, v);
  return url;
}

export async function GET(request: NextRequest) {
  const e = request.nextUrl.searchParams.get("e") ?? "";
  const t = request.nextUrl.searchParams.get("t") ?? "";
  return NextResponse.redirect(pageUrl(request, { e, t }), 303);
}

export async function POST(request: NextRequest) {
  let form: FormData | null = null;
  try {
    form = await request.formData();
  } catch {
    form = null;
  }
  const fromPage = form?.get("source") === "page";
  const e = String(form?.get("e") ?? request.nextUrl.searchParams.get("e") ?? "");
  const t = String(form?.get("t") ?? request.nextUrl.searchParams.get("t") ?? "");
  const email = normaliseEmail(e);

  const respond = (ok: boolean) =>
    fromPage
      ? NextResponse.redirect(pageUrl(request, ok ? { done: "1" } : { error: "1", e, t }), 303)
      : new NextResponse(null, { status: ok ? 200 : 400 });

  if (!email || !verifyUnsubscribeToken(email, t)) return respond(false);

  const resend = getResend();
  let recorded = false;
  let notified = false;
  if (resend) {
    recorded = await markUnsubscribed(resend, email);
    const to = contactToEmail();
    if (to) {
      const { error } = await withRetry(() =>
        resend.emails.send({
          from: FROM_EMAIL,
          to,
          subject: `Unsubscribe: ${email}`,
          text: [
            `${email} unsubscribed from the quiz emails (${fromPage ? "unsubscribe page" : "one-click from their mail app"}).`,
            recorded
              ? "Recorded on the Resend contact: no more prospect email will go to this address."
              : "NOT recorded in Resend (the API refused; the key may be send-only). Please mark this contact unsubscribed in Resend, or make sure nothing else is sent to this address. CASL: honour within 10 business days.",
          ].join("\n"),
        }),
      );
      if (error) console.error("Unsubscribe notice email error:", error);
      else notified = true;
    }
  } else {
    console.error("Unsubscribe not recorded: RESEND_API_KEY is not configured", email);
  }
  return respond(recorded || notified);
}
