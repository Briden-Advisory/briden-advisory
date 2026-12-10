// GET /api/quiz/daily-summary: called once a day by Vercel Cron (see
// vercel.json). Compiles the last 24 hours of quiz records from the Resend
// sent-email list (subjects start with "Quiz record") and emails a summary
// to QUIZ_SUMMARY_TO (default bertram@muse.ai).
//
// Needs CRON_SECRET set in Vercel (Vercel sends it as a Bearer token) and a
// RESEND_API_KEY with permission to read sent emails. Without CRON_SECRET
// the route refuses every request. Without a full-access Resend key the
// list call fails and the route returns an error (nothing is sent).
import { NextRequest, NextResponse } from "next/server";
import { FROM_EMAIL, contactToEmail, getResend } from "@/lib/quizServer";
import { RECORD_SUBJECT_PREFIX, esc } from "@/lib/quizEmail";

export const dynamic = "force-dynamic";
export const maxDuration = 60;

const DAY_MS = 24 * 60 * 60 * 1000;
const MAX_PAGES = 10;
const MAX_DETAIL_FETCHES = 25;

type Rec = { id: string; subject: string; created_at: string; to: string[] };

const SUBJECT_RE = /^Quiz record \((result|details)(, email)?\): (\d+)\/15, (.+)$/;

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

export async function GET(request: NextRequest) {
  const secret = process.env.CRON_SECRET;
  if (!secret) {
    return NextResponse.json({ error: "CRON_SECRET is not configured." }, { status: 503 });
  }
  if (request.headers.get("authorization") !== `Bearer ${secret}`) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  const resend = getResend();
  const owner = contactToEmail();
  if (!resend || !owner) {
    return NextResponse.json({ error: "RESEND_API_KEY or CONTACT_TO_EMAIL is not configured." }, { status: 503 });
  }
  const summaryTo = process.env.QUIZ_SUMMARY_TO?.trim() || "bertram@muse.ai";

  const since = Date.now() - DAY_MS;
  const records: Rec[] = [];
  let after: string | undefined;
  for (let page = 0; page < MAX_PAGES; page++) {
    const res = await resend.emails.list({ limit: 100, ...(after ? { after } : {}) });
    if (res.error || !res.data) {
      console.error("Quiz summary: could not list emails:", res.error);
      return NextResponse.json({ error: "Could not read sent emails from Resend (the key may need full access)." }, { status: 502 });
    }
    const batch = res.data.data;
    for (const e of batch) {
      if (new Date(e.created_at).getTime() >= since && e.subject.startsWith(RECORD_SUBJECT_PREFIX)) {
        records.push({ id: e.id, subject: e.subject, created_at: e.created_at, to: e.to });
      }
    }
    const oldest = batch.length ? new Date(batch[batch.length - 1].created_at).getTime() : 0;
    if (!res.data.has_more || batch.length === 0 || oldest < since) break;
    after = batch[batch.length - 1].id;
  }

  const results = records.filter((r) => r.subject.startsWith(`${RECORD_SUBJECT_PREFIX} (result`));
  const details = records.filter((r) => r.subject.startsWith(`${RECORD_SUBJECT_PREFIX} (details`));
  const bandCounts = new Map<string, number>();
  let scoreTotal = 0;
  for (const r of results) {
    const m = SUBJECT_RE.exec(r.subject);
    if (!m) continue;
    bandCounts.set(m[4], (bandCounts.get(m[4]) ?? 0) + 1);
    scoreTotal += Number(m[3]);
  }
  const withEmail = details.filter((r) => SUBJECT_RE.exec(r.subject)?.[2]);

  // Pull the sorting answers and email for details records (the list call
  // does not return bodies). Capped and throttled for Resend rate limits.
  const lines: string[] = [];
  let fetched = 0;
  for (const r of details) {
    if (fetched >= MAX_DETAIL_FETCHES) break;
    if (fetched > 0) await sleep(600);
    fetched++;
    const got = await resend.emails.get(r.id);
    if (got.error || !got.data?.text) continue;
    const text = got.data.text;
    const get = (label: string) => text.split("\n").find((l) => l.startsWith(label))?.slice(label.length).trim();
    const m = SUBJECT_RE.exec(r.subject);
    const sortAt = text.indexOf("Sorting answers:");
    const sort =
      sortAt === -1
        ? []
        : text
            .slice(sortAt)
            .split("\n")
            .filter((l) => l.startsWith("  ") && l.includes(" -> "));
    lines.push(
      `${m ? `${m[3]}/15 ${m[4]}` : r.subject} | ${get("Email:") ?? "no email"} | ${sort.map((s) => s.split(" -> ")[1]).join(", ") || "no sorting answers"}`,
    );
  }

  const bandText = [...bandCounts.entries()].map(([b, n]) => `${b}: ${n}`).join("; ") || "none";
  const avg = results.length ? (scoreTotal / results.length).toFixed(1) : "n/a";
  const textBody = [
    `Quiz summary for the last 24 hours`,
    ``,
    `Completed quizzes (results viewed): ${results.length}`,
    `Average score: ${avg}/15`,
    `By band: ${bandText}`,
    `Left details: ${details.length} (with email, one-pager sent or attempted: ${withEmail.length})`,
    ``,
    lines.length ? `Details left (score band | email | sorting answers):` : `No details left in this window.`,
    ...lines.map((l) => `- ${l}`),
    details.length > fetched ? `(${details.length - fetched} more not listed; see the quiz record emails in the inbox.)` : "",
    ``,
    `Every individual record is also in the inbox that receives contact enquiries (subjects start with "Quiz record").`,
  ].join("\n");

  const { error } = await resend.emails.send({
    from: FROM_EMAIL,
    to: summaryTo,
    subject: `Quiz summary: ${results.length} completed, ${withEmail.length} with email (last 24 hours)`,
    text: textBody,
    html: `<pre style="font-family:Arial,Helvetica,sans-serif;font-size:15px;white-space:pre-wrap;">${esc(textBody)}</pre>`,
  });
  if (error) {
    console.error("Quiz summary send error:", error);
    return NextResponse.json({ error: "Summary could not be sent." }, { status: 500 });
  }
  return NextResponse.json({ success: true, completed: results.length, details: details.length });
}
