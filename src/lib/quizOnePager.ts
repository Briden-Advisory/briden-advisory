// The visitor's one-page results breakdown, as a PDF attached to the
// delivery email (Email 1). Built on the server from the recomputed result.
// Server-only. House rule: no em dashes in copy.
import { PDFDocument, StandardFonts, rgb, type PDFFont, type PDFPage } from "pdf-lib";
import { COST_LABEL, HOURLY_RATE, MAX_SCORE, formatMoney, hoursText, type QuizResult } from "@/lib/quiz";

const NAVY = rgb(0x16 / 255, 0x29 / 255, 0x4d / 255);
const RUST = rgb(0xc0 / 255, 0x56 / 255, 0x2b / 255);
const INK = rgb(0x1c / 255, 0x27 / 255, 0x33 / 255);
const MUTED = rgb(0x4b / 255, 0x5b / 255, 0x6c / 255);
const SITE = "bridenadvisory.com";

// The standard PDF fonts only cover WinAnsi; keep text to safe characters.
function safe(text: string): string {
  return text
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201c\u201d]/g, '"')
    .replace(/[\u2013\u2014]/g, "-")
    .replace(/[^\x20-\x7e\xa0-\xff]/g, "");
}

function wrap(text: string, font: PDFFont, size: number, width: number): string[] {
  const words = safe(text).split(/\s+/).filter(Boolean);
  const lines: string[] = [];
  let line = "";
  for (const w of words) {
    const next = line ? line + " " + w : w;
    if (font.widthOfTextAtSize(next, size) > width && line) {
      lines.push(line);
      line = w;
    } else line = next;
  }
  if (line) lines.push(line);
  return lines;
}

export async function onePagerPdf(result: QuizResult): Promise<Buffer> {
  const doc = await PDFDocument.create();
  doc.setTitle("Your Front Office Leak Score");
  doc.setAuthor("Briden Advisory");
  const page: PDFPage = doc.addPage([612, 792]);
  const regular = await doc.embedFont(StandardFonts.Helvetica);
  const bold = await doc.embedFont(StandardFonts.HelveticaBold);
  const left = 56;
  const width = 612 - left * 2;
  let y = 792 - 64;

  const para = (text: string, opts: { font?: PDFFont; size?: number; color?: ReturnType<typeof rgb>; gap?: number } = {}) => {
    const font = opts.font ?? regular;
    const size = opts.size ?? 11.5;
    for (const l of wrap(text, font, size, width)) {
      page.drawText(l, { x: left, y, size, font, color: opts.color ?? INK });
      y -= size * 1.45;
    }
    y -= opts.gap ?? 10;
  };

  page.drawText("BRIDEN ADVISORY", { x: left, y, size: 10, font: bold, color: RUST });
  y -= 30;
  para("Where is your front office leaking?", { font: bold, size: 22, color: NAVY, gap: 14 });

  // Score panel
  const panelH = 86;
  page.drawRectangle({ x: left, y: y - panelH + 14, width, height: panelH, color: NAVY });
  page.drawRectangle({ x: left, y: y - panelH + 14, width, height: 4, color: RUST });
  page.drawText("Your Front Office Leak Score", { x: left + 18, y: y - 6, size: 11, font: regular, color: rgb(1, 1, 1) });
  page.drawText(safe(result.score + " of " + MAX_SCORE), { x: left + 18, y: y - 38, size: 28, font: bold, color: rgb(1, 1, 1) });
  page.drawText(safe(result.band.name), { x: left + 150, y: y - 36, size: 16, font: bold, color: rgb(1, 1, 1) });
  y -= panelH + 14;

  para(result.band.verdict, { gap: 12 });
  if (result.band.tier) {
    para("Your band points to " + result.band.tier.name + " (" + result.band.tier.price + "): " + SITE + result.band.tier.href, { color: MUTED, gap: 14 });
  }

  const section = (title: string, body: string) => {
    para(title, { font: bold, size: 13, color: NAVY, gap: 4 });
    para(body, { gap: 14 });
  };
  if (result.biggestLeak) section("Your biggest leak", result.biggestLeak.leak + ". " + result.biggestLeak.leakDetail);
  section(
    "Your time on admin",
    "At " + hoursText(result.hoursPerWeek) + ", that is " + formatMoney(result.yearlyCost) + " a year of " + COST_LABEL +
      " (" + hoursText(result.hoursPerWeek).replace(/^about /, "") + " x $" + HOURLY_RATE + " x 52 weeks.) That is your number, not a promised saving.",
  );
  section("The first thing we would wire up", "You said " + result.q6Reflect + " is the job you would hand off first.");

  y -= 6;
  page.drawRectangle({ x: left, y: y + 6, width, height: 1, color: rgb(0.86, 0.89, 0.93) });
  y -= 18;
  para("Want the full picture? Book a free assessment", { font: bold, size: 14, color: NAVY, gap: 4 });
  para(
    "30 minutes on the phone, then a written recommendation naming exactly what to build first, what it costs, and whether it is worth doing yet. No obligation, and if the honest answer is 'not yet', that is what the recommendation will say.",
    { gap: 8 },
  );
  para(SITE + "/contact", { font: bold, color: RUST, gap: 8 });

  page.drawText("Briden Advisory  |  AI for small businesses  |  " + SITE, { x: left, y: 40, size: 9, font: regular, color: MUTED });
  return Buffer.from(await doc.save());
}
