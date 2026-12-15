// Local solution pages (Dec 15, 2026): one page per real search intent,
// each tied to a service the site already sells. The footer reads this
// list so every page is linked from every page and stays crawlable.

export type Solution = { href: string; label: string };

export const SOLUTIONS: Solution[] = [
  { label: "AI consultant in Vaughan", href: "/solutions/ai-consultant-vaughan" },
  { label: "After-hours enquiries and AI receptionist", href: "/solutions/after-hours-enquiries" },
  { label: "Quote follow-up for contractors", href: "/solutions/quote-follow-up" },
  { label: "Automated review requests", href: "/solutions/automated-review-requests" },
  { label: "Booking and reminders for clinics and studios", href: "/solutions/online-booking-reminders" },
];
