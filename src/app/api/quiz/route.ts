// POST /api/quiz: records a completed quiz and, when asked, emails the
// visitor their one-pager and prompt pack.
//   type "result":  sent when the results are viewed (score-only record).
//   type "details": sent when the visitor submits sorting answers and/or an
//                   email with consent. Sends the record again with the new
//                   details, and the one-pager to the visitor if they gave
//                   an email and ticked the consent box.
// Records go by Resend to CONTACT_TO_EMAIL. The score is always recomputed
// here from the answers; nothing the client says about its score is used.
// The visitor email is fail-safe: it is only sent when EMAIL_POSTAL_ADDRESS
// and EMAIL_UNSUBSCRIBE_SECRET are set and the address could be saved as a
// Resend contact (full-access key), so it always carries the CASL address
// and a working unsubscribe link. Otherwise nothing is sent to the visitor.
import { NextRequest, NextResponse } from "next/server";
import { cleanSorting, computeResult, validAnswers } from "@/lib/quiz";
import {
  DELIVERY_WHY,
  ONE_PAGER_FILENAME,
  PROMPT_PACK_PDF_FILENAME,
  PROMPT_PACK_PDF_PATH,
  PROMPT_PACK_PDF_READY,
  recordSubject,
  recordText,
  visitorEmailHtml,
  visitorEmailSubject,
  visitorEmailText,
} from "@/lib/quizEmail";
import { EMAIL_REGEX, FROM_EMAIL, PROSPECT_FROM_EMAIL, clientIp, contactToEmail, getResend, rateLimited } from "@/lib/quizServer";
import { listUnsubscribeHeaders, normaliseEmail, prospectEmailBlockers, prospectFooter } from "@/lib/emailCompliance";
import { upsertProspect, withRetry } from "@/lib/quizContacts";
import { onePagerPdf } from "@/lib/quizOnePager";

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
    let emailStatus = "not asked";
    let visitorError: { message: string; status: number } | null = null;

    if (wantsEmail) {
      if (rateLimited(`quiz-email:${ip}`, 3, 60 * 60 * 1000) || rateLimited(`quiz-to:${rawEmail.toLowerCase()}`, 1, 60 * 60 * 1000)) {
        return NextResponse.json({ error: "That email has already been sent. Please check your inbox." }, { status: 429 });
      }
      const couldNotSend = { message: "Your email could not be sent just now. Your score is still above.", status: 500 };
      // Fail safe: a prospect email goes out only with the CASL postal
      // address in its footer and a working unsubscribe link.
      const blockers = prospectEmailBlockers();
      if (blockers.length) {
        console.error("Quiz email not sent (fail safe):", blockers.join("; "));
        emailStatus = `no (held by fail safe: ${blockers.join("; ")})`;
        visitorError = couldNotSend;
      } else if (!resend) {
        console.error("Quiz email not sent: RESEND_API_KEY is not configured");
        emailStatus = "no (RESEND_API_KEY not configured)";
        visitorError = couldNotSend;
      } else {
        // The unsubscribe link only works if the address is a Resend
        // contact, so the contact must be saved before anything is sent.
        const prospect = await upsertProspect(resend, rawEmail);
        if (!prospect.ok && prospect.reason === "unsubscribed") {
          emailStatus = "no (this address unsubscribed earlier, so nothing was sent)";
          visitorError = {
            message: "That address has unsubscribed from our email, so we have not sent anything. Your score is still above.",
            status: 409,
          };
        } else if (!prospect.ok) {
          emailStatus = "no (could not save the Resend contact for the unsubscribe link; the Resend key may be send-only)";
          visitorError = couldNotSend;
        } else {
          const recipient = normaliseEmail(rawEmail);
          const footer = prospectFooter(recipient, DELIVERY_WHY);
          const attachments: { filename: string; content?: Buffer; path?: string }[] = [
            { filename: ONE_PAGER_FILENAME, content: await onePagerPdf(result) },
          ];
          if (PROMPT_PACK_PDF_READY) {
            attachments.push({ filename: PROMPT_PACK_PDF_FILENAME, path: "https://bridenadvisory.com" + PROMPT_PACK_PDF_PATH });
          }
          const { error } = await withRetry(() =>
            resend.emails.send({
              from: PROSPECT_FROM_EMAIL,
              replyTo: "chris@bridenadvisory.com",
              to: recipient,
              attachments,
              subject: visitorEmailSubject(),
              html: visitorEmailHtml(result, footer.html),
              text: visitorEmailText(result, footer.text),
              headers: listUnsubscribeHeaders(recipient),
              tags: [{ name: "category", value: "quiz_delivery" }],
            }),
          );
          if (error) {
            console.error("Quiz visitor email error:", error);
            emailStatus = "no (send failed)";
            visitorError = couldNotSend;
          } else {
            emailSent = true;
            emailStatus = "yes";
          }
        }
      }
    }

    // Internal record for Chris (and the daily summary). Failures are
    // logged but never block the visitor.
    if (resend && to) {
      const { error } = await withRetry(() => resend.emails.send({
        from: FROM_EMAIL,
        to,
        subject: recordSubject(type, result, wantsEmail),
        text: recordText(type, answers, result, sorting, wantsEmail ? rawEmail : "", emailStatus),
      }));
      if (error) console.error("Quiz record email error:", error);
    } else {
      console.error("Quiz record not sent: RESEND_API_KEY or CONTACT_TO_EMAIL is not configured");
    }

    if (visitorError) {
      return NextResponse.json({ error: visitorError.message }, { status: visitorError.status });
    }
    return NextResponse.json({ success: true, emailSent });
  } catch (err) {
    console.error("Quiz API error:", err);
    return NextResponse.json({ error: "Something went wrong." }, { status: 500 });
  }
}
