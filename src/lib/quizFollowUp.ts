// The ONE follow-up email to quiz prospects (no drip). Server-only.
//
// Copy: Bertram's final copy (Dec 10), which replaces Jackie's draft in
// drafts/quiz-follow-up.md (kept there for reference). Sent 3 days after
// Email 1, and only to contacts still in the quiz segment who have not
// unsubscribed. Booking through the Contact page removes the contact from
// the segment, so they are skipped. House rule: no em dashes in copy.
// The CASL footer (postal address from EMAIL_POSTAL_ADDRESS + unsubscribe
// link) is added automatically; do not put an address in this file.
import { ctaButtonHtml, esc, preheaderHtml, signOffHtml, signOffText } from "@/lib/quizEmail";

export const FOLLOW_UP_DELAY_DAYS = 3;

export type FollowUpCopy = {
  subject: string;
  preheader: string;
  paragraphs: string[];
  button: string;
};

/** null = held; nothing sends. */
export const FOLLOW_UP_COPY: FollowUpCopy | null = {
  subject: "Did prompt 3 work for you?",
  preheader: "Most owners hit the same wall. It is not a prompt problem.",
  paragraphs: [
    "A few days ago you downloaded Five Prompts to Try Tonight. Most owners tell me the same story: the first two prompts earned their keep, and the third one ran into a wall, because their AI could not see the inbox it was supposed to summarise.",
    "That is not a prompt problem. The prompts are the easy part. Connecting them to your inbox, your calendar and your customer list is the build, and it is a fixed price, in your own accounts, with a 30-day promise behind it.",
    "If you hit that wall, the free assessment is where we map exactly what the connection looks like for your business: 30 minutes, a written recommendation, no obligation.",
  ],
  button: "Book a Free Assessment",
};

/** Extra footer line for the follow-up only. */
export const FOLLOW_UP_WHY = "This is the one follow-up I mentioned. You will not hear from me again unless you reply.";

export function followUpHtml(copy: FollowUpCopy, footerHtml: string): string {
  const body = copy.paragraphs.map((t) => '<p style="margin:0 0 14px;line-height:1.55;">' + esc(t) + "</p>").join("");
  return '<!doctype html><html><body style="margin:0;padding:0;background:#ffffff;">' + preheaderHtml(copy.preheader) +
    '<div style="max-width:620px;margin:0 auto;padding:24px;font-family:Arial,Helvetica,sans-serif;font-size:16px;color:#1c2733;">' +
    body + ctaButtonHtml(copy.button) + signOffHtml() +
    '<hr style="border:none;border-top:1px solid #dbe2ec;margin:26px 0;">' + footerHtml +
    "</div></body></html>";
}

export function followUpText(copy: FollowUpCopy, footerText: string): string {
  return [...copy.paragraphs.flatMap((t) => [t, ""]), copy.button + ": https://bridenadvisory.com/contact", "", signOffText(), "", "---", footerText].join("\n");
}
