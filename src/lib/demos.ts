// Scripted demos (brief section 4, Dec 10 2026; playback model revised
// again the same day at Chris's direction: nothing auto-plays. The visitor
// clicks through every step at their own pace. AI steps advance with a
// Next button outside the frame; the owner's own moments advance only
// with the green button inside the owner's phone frame, so the visitor's
// tap count is exactly the count the demo's copy claims). One master
// story (Jordan's furnace job) in three scaled versions: each tier shows
// the slice of the loop it covers. Pure data: no live AI and no network
// calls. Rendered by src/components/DemoPlayer.tsx. Every name, business
// and figure here belongs to an example scenario and is not a client
// result. Names are placeholders. No email addresses, phone numbers or
// street addresses appear in any frame.

export type DemoMessage = { from: "them" | "us"; text: string };

export type DemoFrame =
  | { kind: "email"; from: string; to: string; subject: string; body: string[]; tag?: string }
  | { kind: "text"; messages: DemoMessage[] }
  | { kind: "booking"; heading: string; lines: string[]; options: string[] }
  | { kind: "briefing"; lines: string[] }
  | { kind: "payment"; title: string; lines: { label: string; value: string }[]; status: string }
  | { kind: "approve"; prompt: string; preview: string[] }
  | { kind: "action"; prompt: string }
  | { kind: "outcome"; closing?: string; text: string };

/** Who performs the step: the assistant, the owner, or the customer. */
export type DemoActor = "ai" | "owner" | "customer";

export type DemoStep = {
  /** Time or day shown in the small label above the frame. */
  when: string;
  /** Who does this step. Drives the badge, the tally and the final review list. */
  actor: DemoActor;
  /**
   * Where the step happens, shown as the frame's label on every step:
   * the customer's computer or phone, the owner's phone, the owner's
   * daily briefing, or the job site.
   */
  context: string;
  /**
   * How the visitor moves on. "next": a Next button outside the frame.
   * "action": no Next button; the visitor clicks the step's own control
   * inside the frame (the owner's green button, or the customer's time
   * choice), and that click is the step.
   */
  advance: "next" | "action";
  /** Label of the in-frame button on an owner action step, e.g. "Approve and send". */
  actionLabel?: string;
  /** Shown in the "assistant at work" line on AI steps. */
  activity?: string;
  /** How many assistant actions this step represents, for the tally and the totals. */
  ai?: number;
  /** One line telling the visitor what is happening. Also read out by screen readers. */
  caption: string;
  /** One line for this step in the final review list on the outcome screen. */
  summary: string;
  frame: DemoFrame;
};

export type Demo = {
  id: "fix-a-leak" | "digital-arm" | "one-front-door";
  tier: string;
  title: string;
  /** Short label for the section header, e.g. "1 owner tap". No runtimes: nothing auto-plays. */
  meta: string;
  intro: string;
  steps: DemoStep[];
};

export const DEMO_LABEL = "Example scenario, scripted";
export const DEMO_DISCLAIMER =
  "Invented for illustration. The names and figures are not client results.";

const OWNER_NOTE = "Nothing is sent until the owner approves it.";

// The shared opening of the master story: Jordan's enquiry, the draft,
// and the owner's approval. Every tier starts here; the tiers differ in
// how much of the loop runs after the booking.
const OPENING: DemoStep[] = [
  {
    when: "9:40 PM",
    actor: "customer",
    context: "Customer's computer · Email",
    advance: "next",
    caption: "Jordan emails after hours, asking for someone to come out.",
    summary: "Jordan emails, asking for someone to come out this week.",
    frame: {
      kind: "email",
      from: "Jordan P. (example customer)",
      to: "Example Heating Co.",
      subject: "Furnace making a noise",
      body: ["Hi, our furnace is making a noise. Can someone come out this week to look at it?"],
      tag: "New enquiry",
    },
  },
  {
    when: "9:41 PM",
    actor: "ai",
    context: "Owner's inbox · Draft",
    advance: "next",
    activity: "Drafting the reply",
    ai: 1,
    caption: "The assistant drafts a reply offering two real times from the owner's calendar.",
    summary: "The AI drafts a reply offering two real times.",
    frame: {
      kind: "email",
      from: "Assistant (draft)",
      to: "Jordan P.",
      subject: "Re: Furnace making a noise",
      body: [
        "Thanks for getting in touch. We can come out this week.",
        "You can book here: [booking link]. The times open right now are Thursday at 10:00 AM and Friday at 1:00 PM.",
      ],
      tag: "Draft, waiting for approval",
    },
  },
  {
    when: "Morning",
    actor: "owner",
    context: "Owner's phone",
    advance: "action",
    actionLabel: "Approve and send",
    caption: "The reply to Jordan is ready. The owner approves it from his phone.",
    summary: "You approve the reply; one tap.",
    frame: {
      kind: "approve",
      prompt: "The reply to Jordan is ready",
      preview: ["Offers Thursday 10:00 AM or Friday 1:00 PM, with the booking link.", OWNER_NOTE],
    },
  },
  {
    when: "Soon after",
    actor: "ai",
    context: "Customer's computer · Email",
    advance: "next",
    activity: "Sending the approved reply",
    ai: 1,
    caption: "The approved email goes back to Jordan with the booking link and the two times.",
    summary: "The AI sends the reply with the booking link.",
    frame: {
      kind: "email",
      from: "Example Heating Co.",
      to: "Jordan P.",
      subject: "Re: Furnace making a noise",
      body: [
        "Thanks for getting in touch. We can come out this week.",
        "Book here: [booking link]. Open right now: Thursday at 10:00 AM, or Friday at 1:00 PM.",
      ],
      tag: "Sent after approval",
    },
  },
  {
    when: "Soon after",
    actor: "customer",
    context: "Customer's computer · Booking",
    advance: "action",
    caption: "Jordan opens the booking link and picks a time. Click a time to book it.",
    summary: "Jordan picks Thursday at 10:00 AM.",
    frame: {
      kind: "booking",
      heading: "Book your visit",
      lines: ["Pick a time. Availability is live from the owner's calendar."],
      options: ["Thursday 10:00 AM", "Friday 1:00 PM"],
    },
  },
  {
    when: "Right away",
    actor: "ai",
    context: "Customer's phone · Text",
    advance: "next",
    activity: "Texting the confirmation",
    ai: 1,
    caption: "Jordan gets a text confirming the booking, and the visit lands on the owner's calendar.",
    summary: "The AI texts Jordan a booking confirmation.",
    frame: {
      kind: "text",
      messages: [{ from: "us", text: "You're booked for Thursday at 10:00 AM. We'll see you then." }],
    },
  },
];

// The shared middle of the master story: the day-before reminder, the
// owner's daily briefing, and the owner's "job done" tap on site.
const JOB_DAY: DemoStep[] = [
  {
    when: "Day before",
    actor: "ai",
    context: "Customer's phone · Text",
    advance: "next",
    activity: "Texting the reminder",
    ai: 1,
    caption: "The day before, Jordan gets a reminder text.",
    summary: "The AI texts Jordan a reminder the day before.",
    frame: {
      kind: "text",
      messages: [{ from: "us", text: "Reminder: we're coming tomorrow at 10:00 AM for your furnace." }],
    },
  },
  {
    when: "Day before",
    actor: "ai",
    context: "Owner's daily briefing",
    advance: "next",
    activity: "Adding the job to the owner's briefing",
    ai: 1,
    caption: "The owner sees the job in his daily briefing, with the address and job notes in the calendar entry.",
    summary: "The AI puts the job in the owner's daily briefing.",
    frame: {
      kind: "briefing",
      lines: ["Tomorrow: Jordan, 10:00 AM furnace tune-up.", "Address and job notes are in the calendar entry."],
    },
  },
  {
    when: "On site",
    actor: "owner",
    context: "Job site · Owner's phone",
    advance: "action",
    actionLabel: "Job done",
    caption: "The work is done. On site, the owner marks the job complete.",
    summary: "You mark the job done; one tap.",
    frame: { kind: "action", prompt: "Finished at Jordan's?" },
  },
];

const INVOICE_STEP: DemoStep = {
  when: "Right after",
  actor: "ai",
  context: "Customer's inbox · Invoice",
  advance: "next",
  activity: "Sending the invoice from the owner's email",
  ai: 1,
  caption: "The assistant sends the invoice by email, from the owner's own email, with a payment link.",
  summary: "The AI emails the invoice from the owner's email.",
  frame: {
    kind: "payment",
    title: "Invoice, sent by email",
    lines: [
      { label: "Furnace tune-up", value: "$850" },
      { label: "Total", value: "$850" },
    ],
    status: "Payment link sent",
  },
};

export const DEMO_FIX_A_LEAK: Demo = {
  id: "fix-a-leak",
  tier: "Fix a Leak",
  title: "The enquiry that didn’t wait",
  meta: "1 owner tap",
  intro: "One late-night enquiry, from inbox to booked job, with one tap from the owner. Click through at your own pace.",
  steps: [
    ...OPENING,
    {
      when: "The result",
      actor: "ai",
      context: "The result",
      advance: "next",
      caption: "What it added up to.",
      summary: "Booked before the owner finished his coffee.",
      frame: {
        kind: "outcome",
        text: "Answered in minutes and booked the next morning; the owner tapped once.",
      },
    },
  ],
};

export const DEMO_DIGITAL_ARM: Demo = {
  id: "digital-arm",
  tier: "The Digital Arm",
  title: "The quote that came back",
  meta: "2 owner taps",
  intro: "The same job, carried through the visit to the invoice, with two taps from the owner. Click through at your own pace.",
  steps: [
    ...OPENING,
    ...JOB_DAY,
    INVOICE_STEP,
    {
      when: "Same day",
      actor: "ai",
      context: "Customer's inbox · Email",
      advance: "next",
      activity: "Setting up the payment follow-up",
      ai: 1,
      caption: "The assistant sets up the follow-up: if the invoice is still open in a few days, it checks in on payment, politely and on its own.",
      summary: "The AI sets up the payment follow-up.",
      frame: {
        kind: "email",
        from: "Example Heating Co.",
        to: "Jordan P.",
        subject: "Your invoice",
        body: [
          "Thanks again for having us out. Your invoice is attached, with a payment link in it.",
          "If it is still open in a few days, I will check in here.",
        ],
        tag: "Sent automatically",
      },
    },
    {
      when: "The result",
      actor: "ai",
      context: "The result",
      advance: "next",
      caption: "What it added up to.",
      summary: "Booked, done and invoiced; the follow-up is already set.",
      frame: {
        kind: "outcome",
        text: "Booked, done and invoiced, with the payment follow-up already set; the owner tapped twice.",
      },
    },
  ],
};

export const DEMO_ONE_FRONT_DOOR: Demo = {
  id: "one-front-door",
  tier: "One Front Door",
  title: "From click to five stars",
  meta: "2 owner taps",
  intro: "A whole job, from the first email to a five-star review, with two taps from the owner. Click through at your own pace.",
  steps: [
    ...OPENING,
    ...JOB_DAY,
    INVOICE_STEP,
    {
      when: "Next morning",
      actor: "ai",
      context: "Customer's inbox · Email",
      advance: "next",
      activity: "Following up and asking for the review",
      ai: 1,
      caption: "The assistant follows up on payment and asks for a Google review, link included. No approval tap; this one runs on its own.",
      summary: "The AI follows up on payment and asks for a review.",
      frame: {
        kind: "email",
        from: "Example Heating Co.",
        to: "Jordan P.",
        subject: "Thanks, and how did we do?",
        body: [
          "Thanks for having us out. Your invoice is paid; your receipt is attached.",
          "If you have a minute, a short Google review helps a lot: [review link].",
        ],
        tag: "Sent automatically",
      },
    },
    {
      when: "The result",
      actor: "ai",
      context: "The result",
      advance: "next",
      caption: "What it added up to.",
      summary: "Paid, with a new five-star review.",
      frame: {
        kind: "outcome",
        closing: "One job booked, done and paid, and a new five-star review.",
        text: "A whole job, from the first email to five stars; the owner tapped twice.",
      },
    },
  ],
};

export const DEMOS = {
  "fix-a-leak": DEMO_FIX_A_LEAK,
  "digital-arm": DEMO_DIGITAL_ARM,
  "one-front-door": DEMO_ONE_FRONT_DOOR,
} as const;
