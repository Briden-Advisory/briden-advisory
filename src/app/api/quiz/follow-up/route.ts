// GET /api/quiz/follow-up: called once a day by Vercel Cron (vercel.json).
// Sends the ONE follow-up email to quiz prospects whose Resend contact was
// created FOLLOW_UP_DELAY_DAYS ago (that UTC calendar day), skipping anyone
// who unsubscribed. Each contact falls in exactly one day, so each gets at
// most one follow-up; an idempotency key per contact guards re-runs.
//
// Sends nothing while:
// - FOLLOW_UP_COPY is null (copy held until Bertram's final copy lands),
// - EMAIL_POSTAL_ADDRESS or EMAIL_UNSUBSCRIBE_SECRET is missing (fail safe),
// - CRON_SECRET is missing or wrong (refuses the request),
// - the Resend key cannot read contacts (needs full access).
import { NextRequest, NextResponse } from "next/server";
import { PROSPECT_FROM_EMAIL, getResend } from "@/lib/quizServer";
import { listUnsubscribeHeaders, prospectEmailBlockers, prospectFooter } from "@/lib/emailCompliance";
import { quizSegmentId, withRetry } from "@/lib/quizContacts";
import { FOLLOW_UP_COPY, FOLLOW_UP_DELAY_DAYS, FOLLOW_UP_WHY, followUpHtml, followUpText } from "@/lib/quizFollowUp";

export const dynamic = "force-dynamic";
export const maxDuration = 60;

const DAY_MS = 24 * 60 * 60 * 1000;
const MAX_PAGES = 20;
const MAX_SENDS = 40;
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

export async function GET(request: NextRequest) {
  const secret = process.env.CRON_SECRET;
  if (!secret) return NextResponse.json({ error: "CRON_SECRET is not configured." }, { status: 503 });
  if (request.headers.get("authorization") !== `Bearer ${secret}`) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  const copy = FOLLOW_UP_COPY;
  if (!copy) return NextResponse.json({ held: true, reason: "Follow-up copy not final yet; nothing sent." });

  const blockers = prospectEmailBlockers();
  if (blockers.length) {
    console.error("Quiz follow-up held (fail safe):", blockers.join("; "));
    return NextResponse.json({ held: true, reason: blockers }, { status: 503 });
  }
  const resend = getResend();
  if (!resend) return NextResponse.json({ error: "RESEND_API_KEY is not configured." }, { status: 503 });
  const segmentId = await quizSegmentId(resend);
  if (!segmentId) return NextResponse.json({ error: "Could not read the quiz segment (Resend key needs full access)." }, { status: 503 });

  const today = new Date();
  const dayStart = Date.UTC(today.getUTCFullYear(), today.getUTCMonth(), today.getUTCDate()) - FOLLOW_UP_DELAY_DAYS * DAY_MS;
  const dayEnd = dayStart + DAY_MS;

  const due: { id: string; email: string }[] = [];
  let after: string | undefined;
  for (let page = 0; page < MAX_PAGES; page++) {
    const res = await withRetry(() =>
      resend.contacts.list(after ? { segmentId, limit: 100, after } : { segmentId, limit: 100 }),
    );
    if (res.error || !res.data) {
      console.error("Quiz follow-up: contacts.list failed:", res.error);
      return NextResponse.json({ error: "Could not list contacts." }, { status: 502 });
    }
    for (const c of res.data.data) {
      const created = new Date(c.created_at).getTime();
      if (!c.unsubscribed && created >= dayStart && created < dayEnd) due.push({ id: c.id, email: c.email });
    }
    if (!res.data.has_more || res.data.data.length === 0) break;
    after = res.data.data[res.data.data.length - 1].id;
  }

  let sent = 0;
  let failed = 0;
  for (const c of due.slice(0, MAX_SENDS)) {
    if (sent + failed > 0) await sleep(600);
    const footer = prospectFooter(c.email, FOLLOW_UP_WHY);
    const { error } = await withRetry(() =>
      resend.emails.send(
        {
          from: PROSPECT_FROM_EMAIL,
          replyTo: "chris@bridenadvisory.com",
          to: c.email,
          subject: copy.subject,
          html: followUpHtml(copy, footer.html),
          text: followUpText(copy, footer.text),
          headers: listUnsubscribeHeaders(c.email),
          tags: [{ name: "category", value: "quiz_follow_up" }],
        },
        { idempotencyKey: `quiz-follow-up:${c.id}` },
      ),
    );
    if (error) {
      failed++;
      console.error("Quiz follow-up send error:", error);
    } else sent++;
  }
  if (due.length > MAX_SENDS) console.error(`Quiz follow-up: ${due.length - MAX_SENDS} due contacts not sent (cap).`);
  return NextResponse.json({ success: true, due: due.length, sent, failed });
}
