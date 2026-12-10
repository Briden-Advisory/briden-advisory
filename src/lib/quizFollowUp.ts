// The ONE follow-up email to quiz prospects (no drip). Server-only.
//
// HELD: the copy is null until Bertram's final copy lands. While it is null
// the follow-up cron sends nothing. When the copy arrives, put it in
// FOLLOW_UP_COPY below and reconcile drafts/quiz-follow-up.md with it.
// The footer (postal address from EMAIL_POSTAL_ADDRESS + unsubscribe link)
// is added automatically; do not put an address in this file.

export const FOLLOW_UP_DELAY_DAYS = 3;

export type FollowUpCopy = {
  subject: string;
  /** Body HTML (paragraphs, CTA). No footer: it is appended. */
  html: string;
  /** Plain-text body. No footer: it is appended. */
  text: string;
};

/** null = held; nothing sends. */
export const FOLLOW_UP_COPY: FollowUpCopy | null = null;

export const FOLLOW_UP_WHY =
  "You are getting this because you asked for the prompt pack on the Leak Score quiz at bridenadvisory.com. This is the one follow-up we said we would send, and the last email unless you reply.";

export function followUpHtml(copy: FollowUpCopy, footerHtml: string): string {
  return `<!doctype html><html><body style="margin:0;padding:0;background:#ffffff;">
<div style="max-width:620px;margin:0 auto;padding:24px;font-family:Arial,Helvetica,sans-serif;font-size:16px;color:#1c2733;">
  ${copy.html}
  <hr style="border:none;border-top:1px solid #dbe2ec;margin:26px 0;">
  ${footerHtml}
</div></body></html>`;
}

export function followUpText(copy: FollowUpCopy, footerText: string): string {
  return `${copy.text}\n\n---\n${footerText}`;
}
