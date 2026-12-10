// Scripted click-through demos (brief section 4, Dec 10 2026). Pure data: no
// live AI and no network calls. Rendered by src/components/DemoPlayer.tsx.
// Every name, business and figure here belongs to an example scenario and is
// not a client result. Names are placeholders. No email addresses, phone
// numbers or street addresses appear in any frame.

export type DemoMessage = { from: "them" | "us"; text: string };

export type DemoFrame =
  | { kind: "email"; from: string; to: string; subject: string; body: string[]; tag?: string }
  | { kind: "text"; threads: { label: string; messages: DemoMessage[] }[] }
  | { kind: "web"; url: string; heading: string; lines: string[]; options?: string[]; selected?: string; action?: string }
  | { kind: "payment"; title: string; lines: { label: string; value: string }[]; status: string }
  | { kind: "review"; stars: number; author: string; text: string; reply?: string }
  | { kind: "approve"; prompt: string; preview: string[]; button: string }
  | { kind: "action"; prompt: string; button: string }
  | { kind: "outcome"; closing?: string; text: string };

export type DemoStep = {
  /** Time or day shown in the small label above the frame. */
  when: string;
  /**
   * The in-scenario action the visitor clicks to move on (for example
   * "Send the email"), instead of a generic Next button. Steps whose frame
   * carries its own button (approve, action, web with an action) omit it.
   */
  advance?: string;
  /** One line telling the visitor what is happening. Also read out by screen readers. */
  caption: string;
  frame: DemoFrame;
};

export type Demo = {
  id: "fix-a-leak" | "digital-arm" | "one-front-door";
  tier: string;
  title: string;
  seconds: string;
  intro: string;
  steps: DemoStep[];
};

export const DEMO_LABEL = "Example scenario, scripted";
export const DEMO_DISCLAIMER =
  "Invented for illustration. The names and figures are not client results.";

const OWNER_NOTE = "Approved by the owner before anything is sent.";

export const DEMO_FIX_A_LEAK: Demo = {
  id: "fix-a-leak",
  tier: "Fix a Leak",
  title: "The enquiry that didn\u2019t wait",
  seconds: "About 40 seconds",
  intro: "One late-night enquiry, from inbox to booked job, with one tap from the owner.",
  steps: [
    {
      when: "9:40 PM",
      caption: "An enquiry lands in the owner\u2019s inbox after hours.",
  advance: "Draft the reply",
      frame: {
        kind: "email",
        from: "Jordan P. (example customer)",
        to: "Example Heating Co.",
        subject: "Furnace making a noise",
        body: ["Furnace making a noise, can someone come this week?"],
        tag: "New enquiry",
      },
    },
    {
      when: "9:41 PM",
      caption: "The assistant drafts a reply offering two real times from the owner\u2019s calendar.",
  advance: "Send for approval",
      frame: {
        kind: "email",
        from: "Assistant (draft)",
        to: "Jordan P.",
        subject: "Re: Furnace making a noise",
        body: [
          "Thanks for getting in touch. We can come out this week.",
          "Which of these suits you: Thursday at 10:00 AM, or Friday at 1:00 PM?",
        ],
        tag: "Draft, waiting for approval",
      },
    },
    {
      when: "Morning",
      caption: "The owner taps Approve over coffee.",
      frame: {
        kind: "approve",
        prompt: "Reply to Jordan P. is ready",
        preview: ["Offers Thursday 10:00 AM or Friday 1:00 PM.", OWNER_NOTE],
        button: "Approve",
      },
    },
    {
      when: "Soon after",
      caption: "The customer picks Thursday 10 AM.",
  advance: "Book Thursday 10:00 AM",
      frame: {
        kind: "text",
        threads: [
          {
            label: "Jordan P.",
            messages: [
              { from: "us", text: "Thursday at 10:00 AM, or Friday at 1:00 PM?" },
              { from: "them", text: "Thursday at 10 works." },
            ],
          },
        ],
      },
    },
    {
      when: "Thursday",
      caption: "Booked. The visit is on the owner\u2019s calendar and the customer has a confirmation.",
  advance: "See the result",
      frame: {
        kind: "text",
        threads: [
          {
            label: "Jordan P.",
            messages: [{ from: "us", text: "You\u2019re booked for Thursday at 10:00 AM. See you then." }],
          },
        ],
      },
    },
    {
      when: "The result",
      caption: "What it added up to.",
      frame: {
        kind: "outcome",
        text: "Answered in minutes, booked before the owner finished his coffee. Touches by the owner: one tap.",
      },
    },
  ],
};

export const DEMO_DIGITAL_ARM: Demo = {
  id: "digital-arm",
  tier: "The Digital Arm",
  title: "The quote that came back",
  seconds: "About 50 seconds",
  intro: "A quote that went quiet, followed up and paid, with two taps from the owner.",
  steps: [
    {
      when: "Tuesday",
      caption: "A $4,800 quote goes out.",
  advance: "Draft the follow-up",
      frame: {
        kind: "email",
        from: "Example Renovations",
        to: "Pat R. (example customer)",
        subject: "Your quote: $4,800",
        body: ["Thanks for having us out. Your quote for the work is $4,800, valid for 30 days."],
        tag: "Quote sent",
      },
    },
    {
      when: "Friday",
      caption: "No reply yet, so the assistant drafts the follow-up.",
  advance: "Send for approval",
      frame: {
        kind: "email",
        from: "Assistant (draft)",
        to: "Pat R.",
        subject: "Re: Your quote: $4,800",
        body: [
          "Just checking in on the quote from Tuesday. Happy to answer any questions.",
          "If it suits, reply here and we will find a start date.",
        ],
        tag: "Draft, waiting for approval",
      },
    },
    {
      when: "Friday",
      caption: "The owner approves the follow-up.",
      frame: {
        kind: "approve",
        prompt: "Follow-up to Pat R. is ready",
        preview: ["Friendly check-in, one clear next step.", OWNER_NOTE],
        button: "Approve",
      },
    },
    {
      when: "Within the hour",
      caption: "The customer replies and books.",
  advance: "Book the job",
      frame: {
        kind: "text",
        threads: [
          {
            label: "Pat R.",
            messages: [
              { from: "us", text: "Just checking in on the quote from Tuesday." },
              { from: "them", text: "Thanks for the nudge. Yes, let\u2019s go ahead. Can you start Monday?" },
              { from: "us", text: "Monday works. You\u2019re booked in." },
            ],
          },
        ],
      },
    },
    {
      when: "After the job",
      caption: "The job is done and the invoice is paid.",
  advance: "Draft the review request",
      frame: {
        kind: "payment",
        title: "Invoice, example scenario",
        lines: [
          { label: "Job", value: "As quoted" },
          { label: "Total", value: "$4,800" },
        ],
        status: "Paid",
      },
    },
    {
      when: "After the job",
      caption: "The assistant drafts the review request.",
  advance: "Send for approval",
      frame: {
        kind: "email",
        from: "Assistant (draft)",
        to: "Pat R.",
        subject: "How did we do?",
        body: [
          "Thanks again for choosing us. If you have a minute, a short Google review helps a lot.",
          "[Review link]",
        ],
        tag: "Draft, waiting for approval",
      },
    },
    {
      when: "After the job",
      caption: "The owner approves the review request.",
      frame: {
        kind: "approve",
        prompt: "Review request to Pat R. is ready",
        preview: ["Short thank-you with the review link.", OWNER_NOTE],
        button: "Approve",
      },
    },
    {
      when: "The result",
      caption: "What it added up to.",
      frame: {
        kind: "outcome",
        text: "A quote that was going quiet on Friday paid on Tuesday. Touches by the owner: two taps.",
      },
    },
  ],
};

export const DEMO_ONE_FRONT_DOOR: Demo = {
  id: "one-front-door",
  tier: "One Front Door",
  title: "From click to five stars",
  seconds: "About 70 seconds",
  intro: "A whole job, from a website booking to a five-star review, with two taps from the owner.",
  steps: [
    {
      when: "9:40 PM",
      caption: "A homeowner lands on the brand new website, picks the service and sees real availability.",
      frame: {
        kind: "web",
        url: "example-heating.example",
        heading: "Furnace tune-up",
        lines: ["Pick a time. Availability is live from the owner\u2019s calendar."],
        options: ["Tomorrow 9:00 AM", "Tomorrow 1:00 PM", "Friday 10:00 AM"],
        selected: "Friday 10:00 AM",
        action: "Confirm this time",
      },
    },
    {
      when: "9:41 PM",
      caption: "The booking goes through and the assistant confirms instantly by text.",
  advance: "Send the job reminder",
      frame: {
        kind: "text",
        threads: [
          {
            label: "Sam T. (example customer)",
            messages: [{ from: "us", text: "You\u2019re booked for Friday at 10:00 AM. Reply here any time." }],
          },
        ],
      },
    },
    {
      when: "Day before",
      caption: "The customer gets a job reminder, and the owner gets a quiet note with the address and what the job needs.",
  advance: "Send the on-our-way message",
      frame: {
        kind: "text",
        threads: [
          { label: "To the customer", messages: [{ from: "us", text: "Reminder: we\u2019re coming tomorrow at 10:00 AM." }] },
          {
            label: "To the owner",
            messages: [{ from: "us", text: "Tomorrow 10:00 AM, tune-up. Address and job notes are in the calendar entry." }],
          },
        ],
      },
    },
    {
      when: "Job morning",
      caption: "An \u201con our way\u201d message goes out on its own.",
  advance: "Do the job",
      frame: {
        kind: "text",
        threads: [{ label: "Sam T.", messages: [{ from: "us", text: "We\u2019re on our way and will arrive around 10:00 AM." }] }],
      },
    },
    {
      when: "Job done",
      caption: "Owner touch one: he taps \u201cjob done\u201d.",
      frame: { kind: "action", prompt: "Finished at Sam T.?", button: "Job done" },
    },
    {
      when: "Right after",
      caption: "The assistant sends the invoice with a payment link.",
  advance: "Pay the invoice",
      frame: {
        kind: "payment",
        title: "Invoice, example scenario",
        lines: [
          { label: "Furnace tune-up", value: "$850" },
          { label: "Total", value: "$850" },
        ],
        status: "Payment link sent",
      },
    },
    {
      when: "Same day",
      caption: "Payment lands. The receipt and a thank-you follow automatically.",
  advance: "Ask for a review",
      frame: {
        kind: "payment",
        title: "Receipt, example scenario",
        lines: [
          { label: "Paid", value: "$850" },
          { label: "Thank-you", value: "Sent automatically" },
        ],
        status: "Paid",
      },
    },
    {
      when: "Next morning",
      caption: "The post-job email asks for a Google review, link included.",
  advance: "See the review",
      frame: {
        kind: "email",
        from: "Example Heating Co.",
        to: "Sam T.",
        subject: "How did we do?",
        body: ["Thanks for choosing us. If you have a minute, a short Google review helps a lot.", "[Review link]"],
        tag: "Sent automatically",
      },
    },
    {
      when: "Next morning",
      caption: "The review lands at five stars, and the assistant drafts the owner\u2019s reply.",
  advance: "Send for approval",
      frame: {
        kind: "review",
        stars: 5,
        author: "Sam T.",
        text: "On time, tidy, and easy to book. Highly recommend.",
        reply: "Draft reply: Thank you, Sam. It was a pleasure to help.",
      },
    },
    {
      when: "Next morning",
      caption: "Owner touch two: he taps Approve on the reply.",
      frame: {
        kind: "approve",
        prompt: "Reply to Sam T.\u2019s review is ready",
        preview: ["Thank you, Sam. It was a pleasure to help.", OWNER_NOTE],
        button: "Approve",
      },
    },
    {
      when: "The result",
      caption: "What it added up to.",
      frame: {
        kind: "outcome",
        closing: "Yesterday: one job booked, one completed, $850 collected, one new five-star review.",
        text: "A whole job, click to five stars. Touches by the owner: two.",
      },
    },
  ],
};

export const DEMOS = {
  "fix-a-leak": DEMO_FIX_A_LEAK,
  "digital-arm": DEMO_DIGITAL_ARM,
  "one-front-door": DEMO_ONE_FRONT_DOOR,
} as const;
