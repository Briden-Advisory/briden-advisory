// Approved tier copy and pricing. Keep this text exactly as approved;
// it is shared by the home page, the services page and the tier pages.
// Each paragraph is split at its first sentence so the price can be
// emphasized; render `lead`, a space, then `rest`.

export type TierCopy = {
  lead: string;
  rest: string;
};

export const FIX_A_LEAK_COPY: TierCopy = {
  lead: "Start with a C$500 diagnostic.",
  rest: "We audit your phones, inbox, and follow-up, and hand you a written fix list. The full $500 is credited toward your build if you go ahead within 30 days. Prefer to skip straight to one fix? Single-system sprints start at C$750.",
};

export const DIGITAL_ARM_COPY: TierCopy = {
  lead: "C$1,500 to build, then C$650 a month.",
  rest: "Your CRM, booking, follow-up automations, and review engine, built with you and managed by us; a C$50 monthly usage credit is included and overages are billed at cost.",
};

// Digital Arm contract term, approved Dec 8, 2026. Shown as its own line
// beside the approved Digital Arm paragraph; the paragraph is unchanged.
export const DIGITAL_ARM_TERM = "Month to month. Commit for 12 months and the monthly fee is C$585.";

// CASL line for The Digital Arm and One Front Door pages, approved
// Dec 8, 2026. A separate line, not part of the approved tier paragraphs.
export const CASL_LINE =
  "Built for Canadian rules: consent records, sender identification and unsubscribe handling are set up as part of the build, in line with CASL.";

export const ONE_FRONT_DOOR = {
  heading: "One Front Door",
  intro:
    "Your whole front door, handled. Everything in The Digital Arm, plus an AI voice assistant that answers your phone around the clock, and a managed service that keeps your marketing moving every month.",
  includedLabel: "What's included (everything in The Digital Arm, plus):",
  included: [
    "AI voice assistant build-out; answers calls 24/7, qualifies the caller, books the job into your calendar, and transfers urgent calls to you",
    "Missed-call text-back and after-hours coverage, so no call ends in a voicemail",
    "One managed campaign a month, written and sent for you; a seasonal promotion, a past-customer reactivation, or a review push, your pick",
    "Monthly voice tuning; we listen, adjust the script and answers, and keep it sharp as your services change",
    "A monthly report that shows calls answered, jobs booked, and campaign results in plain language",
  ],
  price: {
    lead: "C$3,500 to build, then C$1,200 a month.",
    rest: "Month to month after the build; usage beyond your included credit is billed at cost, no markup surprises.",
  } as TierCopy,
};

export const A_LA_CARTE = {
  heading: "Add only what you need",
  // Each item is rendered as `label`, a space, then `detail`.
  items: [
    { label: "Extra campaign in a month:", detail: "C$250 each" },
    { label: "Additional location:", detail: "C$750 to set up, then C$350 a month" },
    {
      label: "Second voice agent (a separate line or department):",
      detail: "C$500 to build, then C$150 a month",
    },
    {
      label: "Something custom:",
      detail: "tell us in the conversation and we will price it in writing before any work starts",
    },
  ],
};
