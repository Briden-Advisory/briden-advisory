// Email builders for the quiz: the visitor's one-pager plus prompt pack,
// and the internal record sent to CONTACT_TO_EMAIL. All user-supplied text
// is escaped. House rule: no em dashes in copy.
import {
  COST_LABEL,
  HOURLY_RATE,
  QUESTIONS,
  Q6,
  MAX_SCORE,
  formatMoney,
  hoursText,
  type QuizAnswers,
  type QuizResult,
  type SortingAnswers,
  SORTING,
  type SortingKey,
} from "@/lib/quiz";
import { PACK_CLOSING, PROMPT_PACK } from "@/lib/promptPack";

const SITE = "https://bridenadvisory.com";
const NAVY = "#16294d";
const RUST = "#c0562b";

export function esc(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export const RECORD_SUBJECT_PREFIX = "Quiz record";

export function recordSubject(kind: "result" | "details", result: QuizResult, hasEmail: boolean): string {
  return `${RECORD_SUBJECT_PREFIX} (${kind}${hasEmail ? ", email" : ""}): ${result.score}/${MAX_SCORE}, ${result.band.name}`;
}

export function recordText(
  kind: "result" | "details",
  answers: QuizAnswers,
  result: QuizResult,
  sorting: SortingAnswers,
  email: string,
  emailStatus: string,
): string {
  const lines = [
    `Quiz completion (${kind === "result" ? "results viewed" : "details submitted"})`,
    `Score: ${result.score}/${MAX_SCORE}`,
    `Band: ${result.band.name}`,
    `Biggest leak: ${result.biggestLeak ? result.biggestLeak.leak : "none (all zero)"}`,
    `Q4 hours assumption: ${hoursText(result.hoursPerWeek)}; yearly ${formatMoney(result.yearlyCost)}`,
    "",
    "Answers:",
    ...QUESTIONS.map((q, i) => `  ${q.prompt} -> ${q.options[answers[i]].label} (${q.options[answers[i]].points})`),
    `  ${Q6.prompt} -> ${result.q6Label}`,
  ];
  const sortKeys = (Object.keys(SORTING) as SortingKey[]).filter((k) => sorting[k]);
  if (sortKeys.length) {
    lines.push("", "Sorting answers:", ...sortKeys.map((k) => `  ${SORTING[k].label} -> ${sorting[k]}`));
  }
  if (kind === "details") {
    lines.push("", `Email: ${email || "not given"}`);
    if (email) lines.push(`One-pager and prompt pack sent: ${emailStatus}`);
  }
  return lines.join("\n");
}

function p(style: string, content: string) {
  return `<p style="margin:0 0 14px;line-height:1.55;${style}">${content}</p>`;
}

// ---------------------------------------------------------------------------
// Email 1: delivery (Bertram's final copy, Dec 10). Sent immediately when a
// visitor submits their email on the results page. House rule: no em dashes,
// so the dashes in the approved copy are written as commas.

/**
 * The prompt pack PDF ("Five Prompts to Try Tonight"). Bertram is producing
 * it; once it is in public/ at this path, set PROMPT_PACK_PDF_READY to true
 * and Email 1 attaches it. Until then the five prompts go in the email body.
 */
export const PROMPT_PACK_PDF_PATH = "/five-prompts-to-try-tonight.pdf";
export const PROMPT_PACK_PDF_READY = false;
export const PROMPT_PACK_PDF_FILENAME = "Five Prompts to Try Tonight.pdf";
export const ONE_PAGER_FILENAME = "Your Leak Score.pdf";

/** No extra footer line on Email 1; the CASL footer is complete as written. */
export const DELIVERY_WHY = "";

export function visitorEmailSubject(): string {
  return "Your Leak Score, and five prompts to try tonight";
}

export const DELIVERY_PREHEADER = "Your one-pager and prompt pack are here. Prompt 3 is where it gets interesting.";

export function preheaderHtml(text: string): string {
  return '<div style="display:none;max-height:0;overflow:hidden;opacity:0;color:transparent;mso-hide:all;">' + esc(text) + "&#8199;&#65279;&#847;".repeat(30) + "</div>";
}

export function ctaButtonHtml(label: string): string {
  return '<p style="margin:22px 0;"><a href="' + SITE + '/contact" style="display:inline-block;background:' + NAVY + ';color:#ffffff;text-decoration:none;font-weight:bold;padding:12px 22px;border-radius:6px;border-bottom:4px solid ' + RUST + ';">' + esc(label) + "</a></p>";
}

// Chris's configured signature (Bertram, Dec 10). No phone number.
export const SIGNATURE_LINES = [
  "Chris Briden",
  "Owner, Briden Advisory",
  "AI consulting for small businesses \u00b7 Greater Toronto Area",
];
export const SIGNATURE_SITE = "bridenadvisory.com";
export const SIGNATURE_EMAIL = "chris@bridenadvisory.com";

export function signOffHtml(): string {
  return p("", "Thanks,<br>Chris") +
    '<p style="margin:0 0 14px;line-height:1.45;font-size:14px;color:#4b5b6c;"><strong style="color:' + NAVY + ';">' + esc(SIGNATURE_LINES[0]) + "</strong><br>" +
    SIGNATURE_LINES.slice(1).map(esc).join("<br>") +
    '<br><a href="' + SITE + '" style="color:' + NAVY + ';">' + SIGNATURE_SITE + "</a> | " +
    '<a href="mailto:' + SIGNATURE_EMAIL + '" style="color:' + NAVY + ';">' + SIGNATURE_EMAIL + "</a></p>";
}

export function signOffText(): string {
  return ["Thanks,", "Chris", "", ...SIGNATURE_LINES, SIGNATURE_SITE + " | " + SIGNATURE_EMAIL].join("\n");
}

function lowerFirst(s: string): string {
  return s ? s.charAt(0).toLowerCase() + s.slice(1) : s;
}

function scoreLines(result: QuizResult): string[] {
  const lines = ["Your Front Office Leak Score: " + result.score + " of " + MAX_SCORE + ", " + result.band.name + "."];
  if (result.biggestLeak) lines.push("Your biggest leak: " + lowerFirst(result.biggestLeak.leak) + ".");
  lines.push("Your time on admin: " + hoursText(result.hoursPerWeek) + ", roughly " + formatMoney(result.yearlyCost) + " a year of your time at $" + HOURLY_RATE + " an hour.");
  if (result.q6Reflect) lines.push("You said " + result.q6Reflect + " is the job you would hand off first.");
  return lines;
}

function attachedLine(): string {
  return PROMPT_PACK_PDF_READY
    ? "Attached: your one-page results breakdown, and Five Prompts to Try Tonight, five copy-and-paste prompts for whatever AI you already use. The first two will save you time tonight. The third is where most owners discover the catch."
    : "Attached: your one-page results breakdown. Below: Five Prompts to Try Tonight, five copy-and-paste prompts for whatever AI you already use. The first two will save you time tonight. The third is where most owners discover the catch.";
}

const CTA_TEXT =
  "Want the full picture? Book a free assessment: 30 minutes on the phone, then a written recommendation naming exactly what to build first, what it costs, and whether it is worth doing yet. No obligation, and if the honest answer is 'not yet', that is what the recommendation will say.";

export function visitorEmailHtml(result: QuizResult, footerHtml: string): string {
  const score = scoreLines(result);
  const inlinePrompts = PROMPT_PACK_PDF_READY
    ? ""
    : '<hr style="border:none;border-top:1px solid #dbe2ec;margin:26px 0;"><h2 style="margin:0 0 12px;font-size:21px;color:' + NAVY + ';">Five Prompts to Try Tonight</h2>' +
      PROMPT_PACK.map(
        (item, i) =>
          '<div style="border:1px solid #dbe2ec;border-radius:6px;padding:16px;margin:0 0 14px;"><p style="margin:0 0 6px;font-weight:bold;color:' + NAVY + ';">' + (i + 1) + ". " + esc(item.title) + (i < 2 ? ' <span style="color:' + RUST + ';font-weight:normal;">(Works tonight)</span>' : "") +
          '</p><p style="margin:0 0 10px;padding:10px 12px;background:#f4f6f9;border-radius:4px;line-height:1.5;">' + esc(item.prompt) +
          '</p><p style="margin:0;line-height:1.5;"><strong>What the connected version does instead:</strong> ' + esc(item.connected) + "</p></div>",
      ).join("") +
      p("font-weight:bold;color:" + NAVY + ";", esc(PACK_CLOSING));

  return '<!doctype html><html><body style="margin:0;padding:0;background:#ffffff;">' + preheaderHtml(DELIVERY_PREHEADER) +
    '<div style="max-width:620px;margin:0 auto;padding:24px;font-family:Arial,Helvetica,sans-serif;font-size:16px;color:#1c2733;">' +
    '<p style="margin:0 0 18px;font-size:13px;letter-spacing:1px;text-transform:uppercase;color:' + RUST + ';font-weight:bold;">Briden Advisory</p>' +
    p("", "Here is everything you asked for.") +
    '<div style="background:' + NAVY + ';color:#ffffff;border-radius:6px;border-bottom:4px solid ' + RUST + ';padding:18px 20px;margin:0 0 18px;">' +
    score.map((l, i) => '<p style="margin:0 0 ' + (i === score.length - 1 ? 0 : 8) + 'px;line-height:1.5;' + (i === 0 ? "font-size:18px;font-weight:bold;" : "") + '">' + esc(l) + "</p>").join("") +
    "</div>" +
    p("", esc(attachedLine())) +
    p("", esc(CTA_TEXT)) +
    ctaButtonHtml("Book a Free Assessment") +
    signOffHtml() +
    inlinePrompts +
    '<hr style="border:none;border-top:1px solid #dbe2ec;margin:26px 0;">' + footerHtml +
    "</div></body></html>";
}

export function visitorEmailText(result: QuizResult, footerText: string): string {
  const lines = [
    "Here is everything you asked for.",
    "",
    ...scoreLines(result),
    "",
    attachedLine(),
    "",
    CTA_TEXT,
    "Book a Free Assessment: " + SITE + "/contact",
    "",
    signOffText(),
  ];
  if (!PROMPT_PACK_PDF_READY) {
    lines.push("", "FIVE PROMPTS TO TRY TONIGHT", "");
    PROMPT_PACK.forEach((item, i) => {
      lines.push((i + 1) + ". " + item.title + (i < 2 ? " (Works tonight)" : ""), "   Prompt: " + item.prompt, "   What the connected version does instead: " + item.connected, "");
    });
    lines.push(PACK_CLOSING);
  }
  lines.push("", "---", footerText);
  return lines.join("\n");
}
