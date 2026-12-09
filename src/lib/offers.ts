// Offer keys used in Book a conversation links, for example
// /contact?offer=fix-a-leak. Each maps to a contact form option.
export const HELP_OPTIONS = [
  "Fix a Leak: your inbox and calendar, handled",
  "The Digital Arm: quotes, bookings and follow-ups, done",
  "One Front Door: your whole front office, run to your spec",
  "Not sure yet",
];

export const DEFAULT_HELP_OPTION = "Not sure yet";

export const OFFER_OPTIONS: Record<string, string> = {
  "fix-a-leak": HELP_OPTIONS[0],
  "digital-arm": HELP_OPTIONS[1],
  "one-front-door": HELP_OPTIONS[2],
};

export function offerKeyForOption(option: string): string {
  const match = Object.entries(OFFER_OPTIONS).find(([, value]) => value === option);
  return match ? match[0] : "not-sure";
}
