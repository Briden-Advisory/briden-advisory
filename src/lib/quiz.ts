// "Where is your front office leaking?" quiz: questions, points, bands,
// verdicts and tier mapping, from Bertram's Dec 10, 2026 brief. Shared by
// the quiz page, the API route and the email builders, so the score is
// always recomputed from the answers on the server. Sorting questions
// never change the score.
import { DIGITAL_ARM, FIX_A_LEAK, ONE_FRONT_DOOR, type Tier } from "@/lib/tiers";

export type QuizOption = { label: string; points: number };

export type QuizQuestion = {
  id: "q1" | "q2" | "q3" | "q4" | "q5";
  prompt: string;
  options: QuizOption[];
  // Plain-words name of the leak if this question scores highest.
  leak: string;
  leakDetail: string;
};

export const QUESTIONS: QuizQuestion[] = [
  {
    id: "q1",
    prompt: "When a new enquiry lands, how fast does it usually get a reply?",
    options: [
      { label: "Within the hour", points: 0 },
      { label: "Same day", points: 1 },
      { label: "Next day or later", points: 2 },
      { label: "Whenever I get to it", points: 3 },
    ],
    leak: "Slow replies to new enquiries",
    leakDetail: "A customer who does not hear back quickly is likely to ask someone else.",
  },
  {
    id: "q2",
    prompt: "A call comes in while you are on a job. What usually happens?",
    options: [
      { label: "Someone always answers", points: 0 },
      { label: "Voicemail, I call back the same day", points: 1 },
      { label: "Voicemail, sometimes never returned", points: 3 },
      { label: "No voicemail set up, or not sure", points: 3 },
    ],
    leak: "Missed calls while you are on a job",
    leakDetail: "A call nobody answers or returns is an enquiry that goes to someone else.",
  },
  {
    id: "q3",
    prompt: "How many of your quotes get followed up at least once?",
    options: [
      { label: "All of them", points: 0 },
      { label: "Most of them", points: 1 },
      { label: "About half", points: 2 },
      { label: "Hardly any; once it is sent, it is sent", points: 3 },
    ],
    leak: "Quotes that go quiet with no follow-up",
    leakDetail: "Work is often won or lost after the quote is sent, not in it.",
  },
  {
    id: "q4",
    prompt: "How many hours a week do you personally spend on inbox, scheduling and admin?",
    options: [
      { label: "Under 2", points: 0 },
      { label: "2 to 5", points: 1 },
      { label: "5 to 10", points: 2 },
      { label: "More than 10", points: 3 },
    ],
    leak: "Too many of your own hours going to inbox and admin",
    leakDetail: "Those are hours you are not on billable work, or not at home.",
  },
  {
    id: "q5",
    prompt: "After a job is finished, how do you ask for a Google review?",
    options: [
      { label: "An email or text goes out every time", points: 0 },
      { label: "I ask in person", points: 1 },
      { label: "Sometimes, when I remember", points: 2 },
      { label: "I don't, really", points: 3 },
    ],
    leak: "Finished jobs that never turn into Google reviews",
    leakDetail: "Reviews are what the next customer reads before they call you.",
  },
];

// Q6 is unscored; it is reflected back on the results page.
export const Q6 = {
  prompt: "If you could hand one job off your plate tomorrow, which would it be?",
  options: [
    { label: "Chasing quotes", reflect: "chasing quotes" },
    { label: "Answering enquiries", reflect: "answering enquiries" },
    { label: "Booking and reminders", reflect: "booking and reminders" },
    { label: "Invoicing and payments", reflect: "invoicing and payments" },
    { label: "Asking for reviews", reflect: "asking for reviews" },
    { label: "My inbox in general", reflect: "your inbox in general" },
  ],
};

export const TOTAL_STEPS = QUESTIONS.length + 1;
export const MAX_SCORE = 15;

// Hours a week used for the cost math, per Q4 answer. Each answer is a
// range, so we use a defensible representative value, and "more than 10"
// uses its floor (10) to stay conservative.
export const Q4_HOURS = [1, 3.5, 7.5, 10];
export const HOURLY_RATE = 75;
export const COST_LABEL = "your time on admin, at a conservative $75 an hour.";

// Sorting questions, asked after the score so the free assessment is
// useful. They never change the score.
export const SORTING = {
  business: {
    label: "What kind of business is it?",
    options: [
      "HVAC",
      "Plumbing",
      "Electrical",
      "Roofing",
      "Landscaping",
      "Cleaning",
      "General contracting",
      "Other",
    ],
  },
  people: {
    label: "How many people, including you?",
    options: ["Just me", "2 to 5", "6 or more"],
  },
  platform: {
    label: "What do your email and calendar run on?",
    options: ["Google", "Microsoft", "Something else", "Not sure"],
  },
  enquiries: {
    label: "Roughly how many enquiries a week?",
    options: ["Under 5", "5 to 15", "More than 15"],
  },
} as const;

export type SortingKey = keyof typeof SORTING;
export type SortingAnswers = Partial<Record<SortingKey, string>>;

export type BandKey = "running-tight" | "leaking-edges" | "leaking-steadily" | "leaking-every-joint";

export type Band = {
  key: BandKey;
  name: string;
  range: string;
  verdict: string;
  tier: Tier | null;
};

export const BANDS: Band[] = [
  {
    key: "running-tight",
    name: "Running tight",
    range: "0 to 3",
    verdict:
      "You probably do not need a build yet. Your front office is holding up. The free checklists on this site and the five prompts below are a better use of your next hour than a build.",
    tier: null,
  },
  {
    key: "leaking-edges",
    name: "Leaking at the edges",
    range: "4 to 8",
    verdict:
      "A few things slip through at the edges. Fix a Leak is built for this: your inbox and calendar handled, with replies drafted in your voice for your one-tap approval.",
    tier: FIX_A_LEAK,
  },
  {
    key: "leaking-steadily",
    name: "Leaking steadily",
    range: "9 to 12",
    verdict:
      "Things slip through on a regular basis. The Digital Arm is built for this: quotes, bookings and follow-ups, done, with you approving what matters.",
    tier: DIGITAL_ARM,
  },
  {
    key: "leaking-every-joint",
    name: "Leaking at every joint",
    range: "13 to 15",
    verdict:
      "There are leaks at most points between the first enquiry and the last review. One Front Door is built for this: your whole front office, run to your spec, in your accounts.",
    tier: ONE_FRONT_DOOR,
  },
];

export function bandForScore(score: number): Band {
  if (score <= 3) return BANDS[0];
  if (score <= 8) return BANDS[1];
  if (score <= 12) return BANDS[2];
  return BANDS[3];
}

// Answers are option indexes: five scored (0 to 3) and one for Q6 (0 to 5).
export type QuizAnswers = number[];

export function validAnswers(value: unknown): value is QuizAnswers {
  if (!Array.isArray(value) || value.length !== TOTAL_STEPS) return false;
  for (let i = 0; i < QUESTIONS.length; i++) {
    const v = value[i];
    if (!Number.isInteger(v) || v < 0 || v >= QUESTIONS[i].options.length) return false;
  }
  const last = value[TOTAL_STEPS - 1];
  return Number.isInteger(last) && last >= 0 && last < Q6.options.length;
}

export type QuizResult = {
  score: number;
  band: Band;
  // Highest-scoring question (ties go to the earlier question); null when
  // every answer scored zero.
  biggestLeak: QuizQuestion | null;
  hoursPerWeek: number;
  yearlyCost: number;
  q6Reflect: string;
  q6Label: string;
};

export function computeResult(answers: QuizAnswers): QuizResult {
  let score = 0;
  let top = -1;
  let topIndex = -1;
  QUESTIONS.forEach((q, i) => {
    const pts = q.options[answers[i]].points;
    score += pts;
    if (pts > top) {
      top = pts;
      topIndex = i;
    }
  });
  const hoursPerWeek = Q4_HOURS[answers[3]];
  const q6 = Q6.options[answers[QUESTIONS.length]];
  return {
    score,
    band: bandForScore(score),
    biggestLeak: top > 0 ? QUESTIONS[topIndex] : null,
    hoursPerWeek,
    yearlyCost: hoursPerWeek * HOURLY_RATE * 52,
    q6Reflect: q6.reflect,
    q6Label: q6.label,
  };
}

export function formatMoney(value: number): string {
  return `$${value.toLocaleString("en-CA")}`;
}

export function hoursText(hours: number): string {
  return `about ${hours} ${hours === 1 ? "hour" : "hours"} a week`;
}

export function cleanSorting(value: unknown): SortingAnswers {
  const out: SortingAnswers = {};
  if (!value || typeof value !== "object") return out;
  for (const key of Object.keys(SORTING) as SortingKey[]) {
    const v = (value as Record<string, unknown>)[key];
    if (typeof v === "string" && (SORTING[key].options as readonly string[]).includes(v)) out[key] = v;
  }
  return out;
}
