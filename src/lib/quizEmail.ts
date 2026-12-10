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
  emailSent: boolean,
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
    if (email) lines.push(`One-pager and prompt pack sent: ${emailSent ? "yes" : "no (send failed)"}`);
  }
  return lines.join("\n");
}

function p(style: string, content: string) {
  return `<p style="margin:0 0 14px;line-height:1.55;${style}">${content}</p>`;
}

export function visitorEmailSubject(): string {
  return "Your Leak Score and five prompts to try tonight";
}

export function visitorEmailHtml(result: QuizResult): string {
  const { band } = result;
  const leak = result.biggestLeak;
  const tierLine = band.tier
    ? p("", `Your band points to <strong>${esc(band.tier.name)}</strong> (${esc(band.tier.price)}): <a href="${SITE}${band.tier.href}" style="color:${NAVY}">see what is in it</a>.`)
    : p("", `Free checklists for your business: <a href="${SITE}/guides" style="color:${NAVY}">bridenadvisory.com/guides</a>.`);

  const prompts = PROMPT_PACK.map(
    (item, i) => `
    <div style="border:1px solid #dbe2ec;border-radius:6px;padding:16px;margin:0 0 14px;">
      <p style="margin:0 0 6px;font-weight:bold;color:${NAVY};">${i + 1}. ${esc(item.title)}</p>
      <p style="margin:0 0 10px;padding:10px 12px;background:#f4f6f9;border-radius:4px;line-height:1.5;">${esc(item.prompt)}</p>
      <p style="margin:0 0 8px;line-height:1.5;color:#4b5b6c;">${esc(item.noticed)}</p>
      <p style="margin:0;line-height:1.5;"><strong>What the connected version does instead:</strong> ${esc(item.connected)}</p>
    </div>`,
  ).join("");

  return `<!doctype html><html><body style="margin:0;padding:0;background:#ffffff;">
<div style="max-width:620px;margin:0 auto;padding:24px;font-family:Arial,Helvetica,sans-serif;font-size:16px;color:#1c2733;">
  <p style="margin:0 0 4px;font-size:13px;letter-spacing:1px;text-transform:uppercase;color:#2b5aa6;">Briden Advisory</p>
  <h1 style="margin:0 0 18px;font-size:26px;color:${NAVY};">Where is your front office leaking?</h1>

  <div style="background:${NAVY};color:#ffffff;border-radius:6px;padding:18px 20px;margin:0 0 18px;">
    <p style="margin:0;font-size:14px;opacity:.8;">Your Leak Score</p>
    <p style="margin:4px 0 0;font-size:34px;font-weight:bold;">${result.score} / ${MAX_SCORE}</p>
    <p style="margin:4px 0 0;font-size:18px;">${esc(band.name)}</p>
  </div>

  ${p("", esc(band.verdict))}
  ${tierLine}
  ${leak ? p("", `<strong>Your biggest leak:</strong> ${esc(leak.leak)}. ${esc(leak.leakDetail)}`) : ""}
  ${p("", `<strong>The cost of admin time:</strong> at ${esc(hoursText(result.hoursPerWeek))}, that is ${formatMoney(result.yearlyCost)} a year of ${esc(COST_LABEL)} That is your number, not a promised saving. (${esc(hoursText(result.hoursPerWeek))} x $${HOURLY_RATE} x 52 weeks.)`)}
  ${p("", `You said ${esc(result.q6Reflect)}. That is the first thing we would wire up.`)}

  <hr style="border:none;border-top:1px solid #dbe2ec;margin:26px 0;">

  <h2 style="margin:0 0 8px;font-size:22px;color:${NAVY};">Five prompts to try tonight</h2>
  ${p("color:#4b5b6c;", "Paste these into your own AI assistant. The first two work on their own. The last three need access that a chat window does not have, so notice what happens.")}
  ${prompts}
  ${p("font-weight:bold;color:" + NAVY + ";font-size:17px;", esc(PACK_CLOSING))}

  <p style="margin:22px 0;"><a href="${SITE}/contact" style="display:inline-block;background:${NAVY};color:#ffffff;text-decoration:none;font-weight:bold;padding:12px 22px;border-radius:6px;border-bottom:4px solid ${RUST};">Book a conversation</a></p>
  ${p("color:#4b5b6c;", "Book the free assessment: 30 to 45 minutes about how your business actually runs, and a written recommendation naming the right starting tier, or an honest &ldquo;not yet.&rdquo; No obligation.")}

  <hr style="border:none;border-top:1px solid #dbe2ec;margin:26px 0;">
  <p style="margin:0;font-size:12px;line-height:1.5;color:#4b5b6c;">You are getting this one email because you asked for it on the quiz at bridenadvisory.com. It was sent by Chris Briden, Briden Advisory, AI consulting for small businesses in the Greater Toronto Area. To opt out of any further email from us, tell us on <a href="${SITE}/contact" style="color:#4b5b6c;">${SITE}/contact</a> and we will remove your address. How we handle your information: <a href="${SITE}/privacy" style="color:#4b5b6c;">${SITE}/privacy</a>.</p>
</div></body></html>`;
}

export function visitorEmailText(result: QuizResult): string {
  const { band } = result;
  const leak = result.biggestLeak;
  return [
    "BRIDEN ADVISORY: Where is your front office leaking?",
    "",
    `Your Leak Score: ${result.score}/${MAX_SCORE}, ${band.name}`,
    band.verdict,
    band.tier ? `Your band points to ${band.tier.name} (${band.tier.price}): ${SITE}${band.tier.href}` : `Free checklists: ${SITE}/guides`,
    leak ? `Your biggest leak: ${leak.leak}. ${leak.leakDetail}` : "",
    `At ${hoursText(result.hoursPerWeek)}, that is ${formatMoney(result.yearlyCost)} a year of ${COST_LABEL} That is your number, not a promised saving.`,
    `You said ${result.q6Reflect}. That is the first thing we would wire up.`,
    "",
    "FIVE PROMPTS TO TRY TONIGHT",
    "",
    ...PROMPT_PACK.flatMap((item, i) => [
      `${i + 1}. ${item.title}`,
      `   Prompt: ${item.prompt}`,
      `   ${item.noticed}`,
      `   What the connected version does instead: ${item.connected}`,
      "",
    ]),
    PACK_CLOSING,
    "",
    `Book a conversation: ${SITE}/contact`,
    "",
    `You are getting this one email because you asked for it on the quiz at bridenadvisory.com. It was sent by Chris Briden, Briden Advisory, AI consulting for small businesses in the Greater Toronto Area. To opt out of any further email from us, tell us at ${SITE}/contact and we will remove your address. Privacy: ${SITE}/privacy`,
  ]
    .filter((l) => l !== undefined)
    .join("\n");
}
