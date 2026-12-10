// CASL and unsubscribe plumbing for the two emails a quiz prospect can get:
// the prompt-pack delivery email and its one follow-up. Server-only.
//
// - The sender's postal address is read from EMAIL_POSTAL_ADDRESS. It is
//   deliberately NOT in this repository and must never appear on the
//   website: it is used only in the footer of those two emails.
// - Unsubscribe links are signed with EMAIL_UNSUBSCRIBE_SECRET (HMAC), so a
//   link only works for the address it was sent to.
// - Unsubscribes are recorded on the Resend contact (unsubscribed: true),
//   which needs a full-access RESEND_API_KEY.
//
// Fail safe: if the address or the secret is missing, prospectEmailBlockers()
// returns a reason and no prospect email is sent.
import { createHmac, timingSafeEqual } from "node:crypto";

export const SITE_URL = "https://bridenadvisory.com";

export function postalAddress(): string | null {
  return process.env.EMAIL_POSTAL_ADDRESS?.trim() || null;
}

function unsubscribeSecret(): string | null {
  return process.env.EMAIL_UNSUBSCRIBE_SECRET?.trim() || null;
}

/** Reasons a prospect email must not be sent right now (empty = OK to send). */
export function prospectEmailBlockers(): string[] {
  const reasons: string[] = [];
  if (!postalAddress()) reasons.push("EMAIL_POSTAL_ADDRESS is not set (CASL sender address)");
  if (!unsubscribeSecret()) reasons.push("EMAIL_UNSUBSCRIBE_SECRET is not set (unsubscribe links)");
  return reasons;
}

export function normaliseEmail(email: string): string {
  return email.trim().toLowerCase();
}

function sign(email: string, secret: string): string {
  return createHmac("sha256", secret).update(`unsubscribe:v1:${normaliseEmail(email)}`).digest("base64url");
}

export function verifyUnsubscribeToken(email: string, token: string): boolean {
  const secret = unsubscribeSecret();
  if (!secret || !email || !token) return false;
  const expected = Buffer.from(sign(email, secret));
  const given = Buffer.from(token);
  return expected.length === given.length && timingSafeEqual(expected, given);
}

/** One-click endpoint (RFC 8058). GET shows the confirm page, POST unsubscribes. */
export function unsubscribeUrl(email: string): string {
  const secret = unsubscribeSecret();
  if (!secret) throw new Error("EMAIL_UNSUBSCRIBE_SECRET is not set");
  const e = encodeURIComponent(normaliseEmail(email));
  return `${SITE_URL}/api/unsubscribe?e=${e}&t=${sign(email, secret)}`;
}

/** Headers that let mail apps show their own Unsubscribe button. */
export function listUnsubscribeHeaders(email: string): Record<string, string> {
  return {
    "List-Unsubscribe": `<${unsubscribeUrl(email)}>`,
    "List-Unsubscribe-Post": "List-Unsubscribe=One-Click",
  };
}

const escHtml = (v: string) =>
  v.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/**
 * CASL footer for prospect emails, in the exact wording Chris approved:
 * sender, postal address, why they are getting it, and a working
 * unsubscribe link. extra is an optional last line (the follow-up adds one).
 * Throws if the address or secret is missing, so callers must check
 * prospectEmailBlockers() first.
 */
export const FOOTER_WHY =
  "You are receiving this because you took the Front Office Leak Quiz at bridenadvisory.com and asked for the prompt pack. One follow-up email will come in a few days; nothing after that.";

export function prospectFooter(email: string, extra = ""): { html: string; text: string } {
  const address = postalAddress();
  if (!address) throw new Error("EMAIL_POSTAL_ADDRESS is not set");
  const url = unsubscribeUrl(email);
  const style = "margin:0 0 8px;font-size:12px;line-height:1.5;color:#4b5b6c;";
  const extraHtml = extra ? '<p style="' + style + '">' + escHtml(extra) + "</p>" : "";
  return {
    html: '<p style="' + style + '">Briden Advisory &middot; ' + escHtml(address) + " &middot; " + escHtml(FOOTER_WHY) + ' <a href="' + escHtml(url) + '" style="color:#4b5b6c;">Unsubscribe</a></p>' + extraHtml,
    text: "Briden Advisory · " + address + " · " + FOOTER_WHY + " Unsubscribe: " + url + (extra ? "\n" + extra : ""),
  };
}
