// POST /api/quiz: records a completed quiz and, when asked, emails the
// visitor their one-pager and prompt pack.
//   type "result":  sent when the results are viewed (score-only record).
//   type "details": sent when the visitor submits sorting answers and/or an
//                   email with consent. Sends the record again with the new
//                   details, and the one-pager to the visitor if they gave
//                   an email and ticked the consent box.
// Records go by Resend to CONTACT_TO_EMAIL. The score is always recomputed
// here from the answers; nothing the client says about its score is used.
import { NextRequest, NextResponse } from "next/server";
import { cleanSorting, computeResult, validAnswers } from "@/lib/quiz";
import {
  recordSubject,
  recordText,
  visitorEmailHtml,
  visitorEmailSubject,
  visitorEmailText,
} from "@/lib/quizEmail";
import { EMAIL_REGEX, FROM_EMAIL, clientIp, contactToEmail, getResend, rateLimited } from "@/lib/quizServer";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json().catch(() => null);
    if (!body || typeof body !== "object") {
      return NextResponse.json({ error: "Bad request." }, { status: 400 });
    }
    if (typeof body.website === "string" && body.website.trim() !== "") {
      // Honeypot field filled in: pretend success.
      return NextResponse.json({ success: true });
    }
    if (!validAnswers(body.answers)) {
      return NextResponse.json({ error: "Bad request." }, { status: 400 });
    }
    const type = body.type === "details" ? "details" : body.type === "result" ? "result" : null;
    if (!type) return NextResponse.json({ error: "Bad request." }, { status: 400 });

    const ip = clientIp(request.headers);
    if (rateLimited(`quiz:${ip}`, 30, 60 * 60 * 1000)) {
      return NextResponse.json({ error: "Too many requests." }, { status: 429 });
    }

    const answers = body.answers;
    const result = computeResult(answers);
    const sorting = cleanSorting(body.sorting);
    const rawEmail = typeof body.email === "string" ? body.email.trim().slice(0, 200) : "";
    const wantsEmail = type === "details" && rawEmail !== "";
    if (wantsEmail && (!EMAIL_REGEX.test(rawEmail) || body.consent !== true)) {
      return NextResponse.json(
        { error: "Please enter a valid email address and tick the box to confirm you want the email." },
        { status: 400 },
      );
    }

    const resend = getResend();
    const to = contactToEmail();
    let emailSent = false;
    let emailError = false;

    if (wantsEmail) {
      if (rateLimited(`quiz-email:${ip}`, 3, 60 * 60 * 1000) || rateLimited(`quiz-to:${rawEmail.toLowerCase()}`, 1, 60 * 60 * 1000)) {
        return NextResponse.json({ error: "That email has already been sent. Please check your inbox." }, { status: 429 });
      }
      if (!resend) {
        console.error("Quiz email not sent: RESEND_API_KEY is not configured");
        emailError = true;
      } else {
        const { error } = await resend.emails.send({
          from: FROM_EMAIL,
          to: rawEmail,
          subject: visitorEmailSubject(),
          html: visitorEmailHtml(result),
          text: visitorEmailText(result),
        });
        if (error) {
          console.error("Quiz visitor email error:", error);
          emailError = true;
        } else {
          emailSent = true;
        }
      }
    }

    // Internal record for Chris (and the daily summary). Failures are
    // logged but never block the visitor.
    if (resend && to) {
      const { error } = await resend.emails.send({
        from: FROM_EMAIL,
        to,
        subject: recordSubject(type, result, wantsEmail),
        text: recordText(type, answers, result, sorting, wantsEmail ? rawEmail : "", emailSent),
      });
      if (error) console.error("Quiz record email error:", error);
    } else {
      console.error("Quiz record not sent: RESEND_API_KEY or CONTACT_TO_EMAIL is not configured");
    }

    if (emailError) {
      return NextResponse.json({ error: "Your email could not be sent just now. Your score is still above." }, { status: 500 });
    }
    return NextResponse.json({ success: true, emailSent });
  } catch (err) {
    console.error("Quiz API error:", err);
    return NextResponse.json({ error: "Something went wrong." }, { status: 500 });
  }
}
