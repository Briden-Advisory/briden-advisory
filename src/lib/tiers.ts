// Approved offer copy: platform-agnostic AI assistant setup, from
// Bertram's Dec 9, 2026 brief. Keep this text exactly as approved; it is
// shared by the home page, the services page, the tier pages, the contact
// page and the site's structured data. House rule: no em dashes in site
// copy, so each tier's name and price are separate fields.

export type TierKey = "fix-a-leak" | "digital-arm" | "one-front-door";

export type Tier = {
  key: TierKey;
  name: string;
  // Price as shown on the site, and as a number for structured data.
  price: string;
  priceValue: number;
  descriptor: string;
  // Tier 1 opens with an intro paragraph; tiers 2 and 3 open with
  // "Everything in ..., plus:".
  intro?: string;
  includesLabel?: string;
  bullets: string[];
  href: string;
  icon: string;
};

export const FIX_A_LEAK: Tier = {
  key: "fix-a-leak",
  name: "Fix a Leak",
  price: "C$999",
  priceValue: 999,
  descriptor: "Your inbox and calendar, handled.",
  intro:
    "Your AI assistant, set up on your platform of choice and trained on your business: what you do, who you serve, how you write, what its job is and is not. Connected to your email and calendar and the systems you already use.",
  bullets: [
    "Inbox triage and filing, so you open a clean inbox",
    "Draft replies in your voice, ready for your one-tap approval",
    "Fast, consistent answers to everyday enquiries",
    "Appointments booked straight into your calendar",
    "Guardrails set with you: what it may send, what it must ask about first",
    "One training session for you, and tuning through the first month",
  ],
  href: "/services/fix-a-leak",
  icon: "/fix-a-leak-icon.webp",
};

export const DIGITAL_ARM: Tier = {
  key: "digital-arm",
  name: "The Digital Arm",
  price: "C$1,999",
  priceValue: 1999,
  descriptor: "Quotes, bookings and follow-ups, done.",
  includesLabel: "Everything in Fix a Leak, plus:",
  bullets: [
    "Quotes drafted from your own price book, margins and markup rules",
    "Appointment scheduling end to end, including confirmations and reminders",
    "Customer conversations on WhatsApp handled within your guardrails",
    "Automatic follow-up on quotes that have gone quiet",
    "Review requests sent after completed jobs",
    "A short morning briefing: what came in, what needs you, what is booked",
  ],
  href: "/services/digital-arm",
  icon: "/digital-arm-icon.webp",
};

export const ONE_FRONT_DOOR: Tier = {
  key: "one-front-door",
  name: "One Front Door",
  price: "C$2,999",
  priceValue: 2999,
  descriptor: "Your whole front office, run to your spec.",
  includesLabel: "Everything in The Digital Arm, plus:",
  bullets: [
    "A front-end website built and maintained by your AI platform",
    "Every front-office task handled to your specifications: inbox, quotes, bookings, follow-ups",
    "Overdue invoice follow-up, polite and persistent",
    "Supplier and vendor email handled",
    "A simple view of every live enquiry, quote and job",
  ],
  href: "/services/one-front-door",
  icon: "/one-front-door-icon.webp",
};

export const TIERS: Tier[] = [FIX_A_LEAK, DIGITAL_ARM, ONE_FRONT_DOOR];

// Offer paragraph (services page and home page). `lead` is the opening
// line, shown as a heading; `rest` is the remainder of the paragraph.
export const OFFER = {
  lead: "Your own AI assistant, set up and trained for your business.",
  rest: "Briden Advisory builds you a working AI assistant on the platform that fits your business: Muse, ChatGPT, Claude, Gemini or Grok. We recommend Muse today; the choice is yours, and the assistant is built in your accounts, on tools you own. It handles the work that eats an owner's week: the inbox, the calendar, the quotes, the follow-ups. You approve what matters, it does the rest. No lock-in, no rented software seat, no agency holding your front office hostage. When we are done, it is yours.",
};

export const HOW_IT_WORKS = [
  {
    title: "Free assessment.",
    desc: "A 30 to 45 minute conversation about how your business actually runs. You get a written recommendation naming the right starting tier, or an honest \"not yet.\"",
  },
  {
    title: "The build.",
    desc: "Your assistant is connected, trained on your business and your voice, and tested against your real work. Every build is finished within one month of kickoff.",
  },
  {
    title: "Handover and training.",
    desc: "You learn to run it in one session, with the guardrails set where you want them: it drafts, you approve anything above the limits you set.",
  },
  {
    title: "After month one.",
    desc: "Run it yourself, or take the optional care plan and we keep it tuned as your business and the platforms change.",
  },
];

// Pricing transparency note (services page, above the tiers).
export const PRICING_NOTE =
  "Every price below is fixed and in writing before work starts. Prices are built from the hours a build takes at our current rate, and early clients lock the founding rate. No published-price games, no quote that doubles at the proposal stage.";

// Upgrade path (services page and all tier pages).
export const UPGRADE_PATH = {
  lead: "Start where you are. Upgrade when you are ready.",
  rest: "Every dollar you have paid applies to the next tier if you upgrade within six months. Fix a Leak to The Digital Arm costs C$1,000 more. The Digital Arm to One Front Door costs C$1,000 more. Starting small is never money wasted.",
};

// The 30-day promise (Chris's decision, Dec 10, 2026; text verbatim from
// Bertram's brief). Shown with the pricing on the home page, the services
// page and every tier page, and in the home FAQ.
export const GUARANTEE = {
  lead: "The 30-day promise.",
  rest: "If, 30 days after your build is complete, it is not doing the jobs named in your written recommendation, I will refund 50% of your build fee. You keep everything that was built. It lives in your accounts, and it stays yours.",
};

// Optional care plan (services page and all tier pages).
export const CARE_PLAN = {
  lead: "Optional care plan: C$149 a month.",
  rest: "After your first month, run your assistant yourself or let us keep a hand in: a monthly tune-up, small workflow changes, and fixes when the AI platforms shift underneath your assistant, which they do. Cancel any time. Your assistant, your accounts and your data stay yours either way.",
  priceValue: 149,
};

// CASL line for The Digital Arm and One Front Door pages, approved
// Dec 8, 2026. A separate line, not part of the tier copy.
export const CASL_LINE =
  "Built for Canadian rules: consent records, sender identification and unsubscribe handling are set up as part of the build, in line with CASL.";

// FAQ additions from the Dec 9, 2026 brief, shown on the home page FAQ.
export const OFFER_FAQS = [
  {
    q: "Which AI platform should I choose?",
    a: "We build on Muse, ChatGPT, Claude, Gemini and Grok. We recommend Muse today because it is the strongest fit for this work right now; if that changes, we will tell you, and because the assistant lives in your accounts, switching is your decision, not a hostage negotiation.",
  },
  {
    q: "Do I pay for the AI itself?",
    a: "Yes, directly to the provider, in your own account. That is deliberate: you own the subscription, the data and the assistant. We never mark it up and never hold it.",
  },
  {
    q: "Can it answer my phone?",
    a: "The core builds cover your written front office: email, messages, quotes, bookings and follow-ups. If you want calls answered too, an AI voice assistant is available as an add-on. It is scoped to your call volume and how you want calls handled, and priced in writing before any work starts.",
  },
  {
    q: "What if it gets something wrong?",
    a: "It works inside guardrails you set. It drafts; you approve anything above your limits. Nothing reaches a customer that you have not cleared, until you decide otherwise.",
  },
  {
    q: "What if it does not work out?",
    a: "If, 30 days after your build is complete, it is not doing the jobs named in your written recommendation, I will refund 50% of your build fee. You keep everything that was built, because it lives in your accounts and stays yours.",
  },
  {
    q: "How long does it take?",
    a: "Every build is complete within one month of kickoff, most of the value live in the first two weeks.",
  },
];

// Add-ons (services page). Short list, no fixed prices: every add-on is
// scoped and priced in the client's proposal from the build rate.
// Lines from Bertram's Dec 9 decisions, cleared for merge Dec 9; the AI
// voice assistant line is Bertram's wording, verbatim, and is scoped and
// priced in the conversation. Each item renders as `label`, a colon,
// then `detail` (no em dashes in site copy).
export const BUILD_RATE = "C$100/hr";

export const ADD_ONS = {
  heading: "Add-ons",
  items: [
    { label: "Additional workflow build", detail: "priced in your proposal" },
    { label: "Connecting an additional system or tool", detail: "priced in your proposal" },
    { label: "Extra training session", detail: "priced in your proposal" },
    {
      label: "AI voice assistant (add-on)",
      detail:
        "a voice agent that answers your calls, takes the details and books the job into your calendar. Every voice build is different, so this one is scoped and priced with you in the conversation, in writing, before any work starts.",
    },
  ],
  note: "Add-on builds are priced from our current build rate of C$100/hr and confirmed in your proposal. The AI voice assistant is scoped to your business and priced in the conversation, in writing, before any work starts.",
};
