// Server-only helpers for the quiz routes: Resend client, sender, and a
// small best-effort rate limiter (per server instance, so it slows abuse
// but is not a hard guarantee).
import { Resend } from "resend";

export const FROM_EMAIL = "Briden Advisory <noreply@bridenadvisory.com>";
/** Sender for the two prospect emails (delivery + one follow-up), so replies land with Chris. */
export const PROSPECT_FROM_EMAIL = "Chris Briden <chris@bridenadvisory.com>";
export const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

let _resend: Resend | null = null;

export function getResend(): Resend | null {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) return null;
  if (!_resend) _resend = new Resend(apiKey);
  return _resend;
}

export function contactToEmail(): string | null {
  return process.env.CONTACT_TO_EMAIL?.trim() || null;
}

const hits = new Map<string, number[]>();

export function rateLimited(key: string, max: number, windowMs: number): boolean {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((t) => now - t < windowMs);
  if (recent.length >= max) {
    hits.set(key, recent);
    return true;
  }
  recent.push(now);
  hits.set(key, recent);
  if (hits.size > 5000) {
    for (const [k, v] of hits) if (v.every((t) => now - t >= windowMs)) hits.delete(k);
  }
  return false;
}

export function clientIp(headers: Headers): string {
  return headers.get("x-forwarded-for")?.split(",")[0]?.trim() || headers.get("x-real-ip") || "unknown";
}
