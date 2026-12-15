// Cost calculators ("cost of doing it manually" quizzes). Every result is
// built only from the visitor's own numbers; there are no industry
// averages or invented statistics here. The formula is shown in full on
// the result, and the result ends with the free assessment button and a
// line tying it to the right starting tier.

import { DIGITAL_ARM, FIX_A_LEAK, ONE_FRONT_DOOR, type Tier } from "@/lib/tiers";

export type CalculatorKey = "missed-calls" | "admin-time" | "slow-replies";

export type CalculatorInput = {
  id: string;
  label: string;
  help: string;
  // Shown before or after the number, for example "$" or "%".
  prefix?: string;
  suffix?: string;
  min: number;
  max: number;
  step: number;
  placeholder: string;
};

export type CalculatorChoice = {
  id: string;
  label: string;
  options: { label: string; tier: Tier }[];
};

export type Calculator = {
  key: CalculatorKey;
  href: string;
  // Page title and meta description.
  title: string;
  description: string;
  // Short name for cards and links.
  name: string;
  eyebrow: string;
  heading: string;
  intro: string;
  inputs: CalculatorInput[];
  choice?: CalculatorChoice;
  // Related guide shown under the calculator.
  guideHref: string;
  guideLabel: string;
};

export type CalculatorResult = {
  weekly?: number;
  monthly: number;
  yearly: number;
  // The formula with the visitor's numbers, in plain words.
  math: string[];
  tier?: Tier;
  // One line tying the result to the right starting point.
  packageLine: string;
  // Compare a fixed build price with the monthly cost, when it is fair to.
  compareTier?: Tier;
};

export function money(value: number): string {
  return "$" + Math.round(value).toLocaleString("en-CA");
}

function num(value: number): string {
  return value.toLocaleString("en-CA", { maximumFractionDigits: 2 });
}

export const MISSED_CALLS: Calculator = {
  key: "missed-calls",
  href: "/calculators/missed-calls",
  title: "Missed call cost calculator: what unanswered calls cost you",
  description:
    "Work out what missed calls cost your business each month, using your own numbers: calls missed a week, how many would have booked, and your average job value.",
  name: "What missed calls cost you",
  eyebrow: "Cost calculator · Missed calls",
  heading: "What do missed calls cost you each month?",
  intro:
    "Three numbers, about a minute. Use your own best guesses; your call log is the best place to start. Nothing you type is saved or sent.",
  inputs: [
    {
      id: "calls",
      label: "How many calls do you miss in a normal week?",
      help: "Count calls that rang out or went to voicemail while you were on a job, driving or closed.",
      suffix: "calls a week",
      min: 0,
      max: 1000,
      step: 1,
      placeholder: "5",
    },
    {
      id: "share",
      label: "Out of every 100 of those calls, how many would have turned into a booked job?",
      help: "Your own estimate, as a percentage. Some missed calls are suppliers or spam, so leave those out.",
      suffix: "%",
      min: 0,
      max: 100,
      step: 1,
      placeholder: "20",
    },
    {
      id: "value",
      label: "What is your average job worth?",
      help: "The typical invoice for one job, before tax.",
      prefix: "$",
      min: 0,
      max: 1000000,
      step: 1,
      placeholder: "400",
    },
  ],
  guideHref: "/guides/stop-losing-jobs-to-missed-calls",
  guideLabel: "Missed calls: how to stop losing jobs when you cannot pick up",
};

export const ADMIN_TIME: Calculator = {
  key: "admin-time",
  href: "/calculators/admin-time",
  title: "Admin time cost calculator: what manual follow-up costs you",
  description:
    "Put a dollar figure on the hours you spend on email, follow-ups, quotes and admin each week, using your own hours and what an hour of your time is worth.",
  name: "What manual admin and follow-up cost you",
  eyebrow: "Cost calculator · Admin time",
  heading: "What does manual follow-up and admin cost you?",
  intro:
    "Two numbers and one tap. Count the hours you or your staff spend on replies, booking, quotes, chasing and invoices. Nothing you type is saved or sent.",
  inputs: [
    {
      id: "hours",
      label: "How many hours a week go to email, follow-up and admin?",
      help: "Include evenings and weekends. Add up everyone who does it, not only you.",
      suffix: "hours a week",
      min: 0,
      max: 168,
      step: 0.5,
      placeholder: "8",
    },
    {
      id: "rate",
      label: "What is an hour of that time worth?",
      help: "Your billable rate, or what you would pay someone to do it. Your call.",
      prefix: "$",
      suffix: "an hour",
      min: 0,
      max: 10000,
      step: 1,
      placeholder: "75",
    },
  ],
  choice: {
    id: "where",
    label: "Where does most of that time go?",
    options: [
      { label: "The inbox, replying to enquiries and booking appointments", tier: FIX_A_LEAK },
      { label: "Quotes, reminders and chasing quotes that went quiet", tier: DIGITAL_ARM },
      { label: "All of it, including invoices and supplier email", tier: ONE_FRONT_DOOR },
    ],
  },
  guideHref: "/guides/what-to-automate-first",
  guideLabel: "What to automate first in a small service business",
};

export const SLOW_REPLIES: Calculator = {
  key: "slow-replies",
  href: "/calculators/slow-replies",
  title: "Slow reply cost calculator: what late quotes and bookings cost you",
  description:
    "Estimate what slow replies to quote and booking requests cost you each month, using your own request volume, how many you lose to a late reply, and your average job value.",
  name: "What slow quote and booking replies cost you",
  eyebrow: "Cost calculator · Slow replies",
  heading: "What do slow quote and booking replies cost you?",
  intro:
    "Three numbers, about a minute. Think about the requests that went to someone else because your reply came a day or two late. Nothing you type is saved or sent.",
  inputs: [
    {
      id: "requests",
      label: "How many quote or booking requests do you get in a month?",
      help: "Calls, emails, web forms and messages that asked for a price or a time.",
      suffix: "requests a month",
      min: 0,
      max: 10000,
      step: 1,
      placeholder: "30",
    },
    {
      id: "lost",
      label: "Out of every 100 of those, how many do you lose because the reply was slow?",
      help: "Your own estimate, as a percentage: the customer booked someone else, or went quiet, before you got back to them.",
      suffix: "%",
      min: 0,
      max: 100,
      step: 1,
      placeholder: "10",
    },
    {
      id: "value",
      label: "What is your average job worth?",
      help: "The typical invoice for one job, before tax.",
      prefix: "$",
      min: 0,
      max: 1000000,
      step: 1,
      placeholder: "600",
    },
  ],
  guideHref: "/guides/quote-follow-up-checklist",
  guideLabel: "Quote follow-up checklist for small business owners",
};

export const CALCULATORS: Calculator[] = [MISSED_CALLS, ADMIN_TIME, SLOW_REPLIES];

export function computeCalculator(
  key: CalculatorKey,
  values: Record<string, number>,
  choiceIndex?: number,
): CalculatorResult {
  if (key === "missed-calls") {
    const { calls, share, value } = values;
    const weekly = calls * (share / 100) * value;
    const yearly = weekly * 52;
    return {
      weekly,
      monthly: yearly / 12,
      yearly,
      math: [
        num(calls) + " missed calls a week x " + num(share) + "% that would have booked x " + money(value) + " a job = " + money(weekly) + " a week.",
        money(weekly) + " a week x 52 weeks = " + money(yearly) + " a year. Divided by 12, that is " + money(yearly / 12) + " a month.",
      ],
      packageLine:
        "Answering the phone itself is the AI voice assistant add-on, scoped to your call volume and priced in writing in the free assessment. When a caller you missed follows up by email, text or your website, Fix a Leak (C$999) gets them a fast reply and a time booked in your calendar.",
      tier: FIX_A_LEAK,
    };
  }
  if (key === "admin-time") {
    const { hours, rate } = values;
    const yearly = hours * rate * 52;
    const tier = ADMIN_TIME.choice!.options[choiceIndex ?? 0].tier;
    const lines: Record<string, string> = {
      "fix-a-leak":
        "Inbox and calendar time is what Fix a Leak (C$999) is built for: triage, draft replies in your voice for your approval, and appointments booked straight into your calendar.",
      "digital-arm":
        "Quotes and follow-up are what The Digital Arm (C$1,999) adds: quotes drafted from your own price book, reminders, and automatic follow-up on quotes that have gone quiet.",
      "one-front-door":
        "When it is all of it, One Front Door (C$2,999) runs the whole front office to your spec, including overdue invoice follow-up and supplier email.",
    };
    return {
      weekly: hours * rate,
      monthly: yearly / 12,
      yearly,
      math: [
        num(hours) + " hours a week x " + money(rate) + " an hour = " + money(hours * rate) + " a week.",
        money(hours * rate) + " a week x 52 weeks = " + money(yearly) + " a year. Divided by 12, that is " + money(yearly / 12) + " a month.",
      ],
      tier,
      compareTier: tier,
      packageLine: lines[tier.key],
    };
  }
  const { requests, lost, value } = values;
  const monthly = requests * (lost / 100) * value;
  return {
    monthly,
    yearly: monthly * 12,
    math: [
      num(requests) + " requests a month x " + num(lost) + "% lost to a slow reply x " + money(value) + " a job = " + money(monthly) + " a month.",
      money(monthly) + " a month x 12 months = " + money(monthly * 12) + " a year.",
    ],
    tier: DIGITAL_ARM,
    compareTier: DIGITAL_ARM,
    packageLine:
      "Fast quotes and bookings are what The Digital Arm (C$1,999) is built for: quotes drafted from your own price book for your approval, appointments scheduled end to end, and follow-up on quotes that have gone quiet.",
  };
}

// "The build costs about N months of what you entered", in plain words.
// Uses only the published price and the visitor's own monthly figure.
export function compareLine(tier: Tier, monthly: number): string | null {
  if (!(monthly > 0)) return null;
  const months = tier.priceValue / monthly;
  const span =
    months < 1
      ? "less than one month"
      : months < 1.5
        ? "about one month"
        : "about " + Math.round(months) + " months";
  return tier.name + " is a one-time " + tier.price + " build. At your numbers, that is " + span + " of this cost. Your estimate, not a promised saving.";
}
