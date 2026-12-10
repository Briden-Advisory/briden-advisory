// Resend contacts for quiz prospects (people who asked for the prompt pack).
// Server-only. Every call here needs a full-access RESEND_API_KEY; with a
// send-only key they fail, and the quiz route then does not send the
// prospect email (it cannot promise a working unsubscribe without them).
//
// Contacts live in the Resend segment named QUIZ_SEGMENT_NAME, created on
// first use. The follow-up cron only ever looks at that segment.
import type { Resend } from "resend";
import { normaliseEmail } from "@/lib/emailCompliance";

export const QUIZ_SEGMENT_NAME = "Leak Score quiz: prompt pack requests";

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

type ResendResult<T> = { data: T | null; error: { name?: string; message?: string; statusCode?: number | null } | null };

/** Retries once or twice on Resend rate limits (default 2 requests a second). */
export async function withRetry<T>(call: () => Promise<ResendResult<T>>): Promise<ResendResult<T>> {
  let res = await call();
  for (let i = 0; i < 2 && res.error && (res.error.name === "rate_limit_exceeded" || res.error.statusCode === 429); i++) {
    await sleep(700);
    res = await call();
  }
  return res;
}

let segmentId: string | null = null;

export async function quizSegmentId(resend: Resend): Promise<string | null> {
  if (segmentId) return segmentId;
  const list = await withRetry(() => resend.segments.list({ limit: 100 }));
  if (list.error || !list.data) {
    console.error("Resend segments.list failed:", list.error);
    return null;
  }
  const found = list.data.data.find((s) => s.name === QUIZ_SEGMENT_NAME);
  if (found) return (segmentId = found.id);
  const created = await withRetry(() => resend.segments.create({ name: QUIZ_SEGMENT_NAME }));
  if (created.error || !created.data) {
    console.error("Resend segments.create failed:", created.error);
    return null;
  }
  return (segmentId = created.data.id);
}

export type ProspectStatus =
  | { ok: true; contactId: string; isNew: boolean }
  | { ok: false; reason: "unsubscribed" | "resend_error" };

/**
 * Makes sure the prospect is a contact in the quiz segment. Someone who has
 * unsubscribed before is never re-subscribed by the quiz form (anyone can
 * type an address into it), so they get no email.
 */
export async function upsertProspect(resend: Resend, rawEmail: string): Promise<ProspectStatus> {
  const email = normaliseEmail(rawEmail);
  const seg = await quizSegmentId(resend);
  if (!seg) return { ok: false, reason: "resend_error" };

  const existing = await withRetry(() => resend.contacts.get({ email }));
  if (existing.data) {
    if (existing.data.unsubscribed) return { ok: false, reason: "unsubscribed" };
    const added = await withRetry(() => resend.contacts.segments.add({ email, segmentId: seg }));
    if (added.error) console.error("Resend contacts.segments.add failed:", added.error);
    return { ok: true, contactId: existing.data.id, isNew: false };
  }
  if (existing.error && existing.error.name !== "not_found" && existing.error.statusCode !== 404) {
    console.error("Resend contacts.get failed:", existing.error);
    return { ok: false, reason: "resend_error" };
  }
  const created = await withRetry(() =>
    resend.contacts.create({ email, unsubscribed: false, segments: [{ id: seg }] }),
  );
  if (created.error || !created.data) {
    console.error("Resend contacts.create failed:", created.error);
    return { ok: false, reason: "resend_error" };
  }
  return { ok: true, contactId: created.data.id, isNew: true };
}

/** Records an unsubscribe on the Resend contact. Returns false if Resend refused. */
export async function markUnsubscribed(resend: Resend, rawEmail: string): Promise<boolean> {
  const email = normaliseEmail(rawEmail);
  const updated = await withRetry(() => resend.contacts.update({ email, unsubscribed: true }));
  if (!updated.error) return true;
  if (updated.error.name === "not_found" || updated.error.statusCode === 404) {
    const created = await withRetry(() => resend.contacts.create({ email, unsubscribed: true }));
    if (!created.error) return true;
    console.error("Resend contacts.create (unsubscribed) failed:", created.error);
    return false;
  }
  console.error("Resend contacts.update (unsubscribe) failed:", updated.error);
  return false;
}
