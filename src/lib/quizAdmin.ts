// Admin helpers for the quiz follow-up list (Bertram's manual reply
// suppression). Server-only.
//
// Access is gated by QUIZ_ADMIN_TOKEN (a Vercel env var; never in the repo).
// The login form exchanges the token for an httpOnly cookie that holds only a
// keyed hash of it, so the token is not stored in the browser. Scripts can
// instead send "Authorization: Bearer <token>" to the JSON endpoint.
//
// Removing someone takes them out of the quiz segment in Resend. The
// follow-up cron only reads that segment, so a removed person is skipped
// automatically on every later run (same mechanism as someone who books).
// Everything here needs a full-access RESEND_API_KEY.
import { createHmac, timingSafeEqual } from "node:crypto";
import type { Resend } from "resend";
import { normaliseEmail } from "@/lib/emailCompliance";
import { FOLLOW_UP_DELAY_DAYS } from "@/lib/quizFollowUp";
import { quizSegmentId, withRetry } from "@/lib/quizContacts";

export const ADMIN_COOKIE = "quiz_admin";
export const FOLLOW_UP_HOUR_UTC = 14; // matches the cron in vercel.json
const DAY_MS = 24 * 60 * 60 * 1000;
const MAX_PAGES = 20;

function adminToken(): string | null {
  return process.env.QUIZ_ADMIN_TOKEN?.trim() || null;
}

function safeEqual(a: string, b: string): boolean {
  const x = Buffer.from(a);
  const y = Buffer.from(b);
  return x.length === y.length && timingSafeEqual(x, y);
}

export function adminConfigured(): boolean {
  return adminToken() !== null;
}

export function checkToken(candidate: string): boolean {
  const t = adminToken();
  return !!t && !!candidate && safeEqual(candidate.trim(), t);
}

export function cookieValue(): string | null {
  const t = adminToken();
  return t ? createHmac("sha256", t).update("quiz-admin-cookie:v1").digest("base64url") : null;
}

export function cookieValid(value: string | undefined): boolean {
  const expected = cookieValue();
  return !!expected && !!value && safeEqual(value, expected);
}

export function bearerValid(header: string | null): boolean {
  return !!header && header.startsWith("Bearer ") && checkToken(header.slice(7));
}

export type PendingContact = {
  email: string;
  signedUp: string; // ISO
  followUpAt: string; // ISO, when the cron will send it
  status: "due today" | "scheduled" | "overdue";
};

/**
 * Contacts in the quiz segment still waiting for the follow-up: not
 * unsubscribed and signed up from (today - delay) onward in UTC. Soonest
 * first. Anyone older than that already had their one follow-up (or missed
 * it), so they are not listed.
 */
export async function listPending(resend: Resend): Promise<{ ok: true; items: PendingContact[] } | { ok: false; error: string }> {
  const segmentId = await quizSegmentId(resend);
  if (!segmentId) return { ok: false, error: "Could not read the quiz list in Resend. The Resend key needs full access." };
  const now = new Date();
  const todayStart = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate());
  const earliest = todayStart - FOLLOW_UP_DELAY_DAYS * DAY_MS;
  const items: PendingContact[] = [];
  let after: string | undefined;
  for (let page = 0; page < MAX_PAGES; page++) {
    const res = await withRetry(() => resend.contacts.list(after ? { segmentId, limit: 100, after } : { segmentId, limit: 100 }));
    if (res.error || !res.data) return { ok: false, error: "Resend would not list the contacts. The Resend key needs full access." };
    for (const c of res.data.data) {
      const created = new Date(c.created_at).getTime();
      if (c.unsubscribed || created < earliest) continue;
      const day = Date.UTC(new Date(created).getUTCFullYear(), new Date(created).getUTCMonth(), new Date(created).getUTCDate());
      const sendAt = day + FOLLOW_UP_DELAY_DAYS * DAY_MS + FOLLOW_UP_HOUR_UTC * 60 * 60 * 1000;
      const sendDay = day + FOLLOW_UP_DELAY_DAYS * DAY_MS;
      items.push({
        email: c.email,
        signedUp: new Date(created).toISOString(),
        followUpAt: new Date(sendAt).toISOString(),
        status: sendDay === todayStart ? (now.getTime() >= sendAt ? "overdue" : "due today") : "scheduled",
      });
    }
    if (!res.data.has_more || res.data.data.length === 0) break;
    after = res.data.data[res.data.data.length - 1].id;
  }
  items.sort((a, b) => a.followUpAt.localeCompare(b.followUpAt));
  return { ok: true, items };
}

/** Takes the person out of the quiz list so the follow-up skips them. */
export async function removeFromFollowUp(resend: Resend, rawEmail: string): Promise<{ ok: boolean; error?: string }> {
  const email = normaliseEmail(rawEmail);
  if (!email) return { ok: false, error: "No email given." };
  const segmentId = await quizSegmentId(resend);
  if (!segmentId) return { ok: false, error: "Could not read the quiz list in Resend." };
  const res = await withRetry(() => resend.contacts.segments.remove({ email, segmentId }));
  if (res.error && res.error.statusCode !== 404) return { ok: false, error: "Resend would not remove them." };
  return { ok: true };
}
