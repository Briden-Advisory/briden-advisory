import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { MISSED_CALLS_GUIDE } from "@/lib/guides";
import GuideArticle, { type ArticleFaq, type ArticleSection } from "@/components/GuideArticle";

export const metadata: Metadata = pageMetadata({
  title: MISSED_CALLS_GUIDE.title,
  description: MISSED_CALLS_GUIDE.description,
  path: MISSED_CALLS_GUIDE.href,
});

const SECTIONS: ArticleSection[] = [
  {
    heading: "Count what you are missing",
    paragraphs: [
      "Before you change anything, look at one normal week. Your phone's call log, or your phone provider's online account, shows every call that rang out or went to voicemail.",
    ],
    bullets: [
      "How many calls did you miss, and at what times of day? On a job, driving, at lunch, after hours?",
      "How many left a voicemail, and how many hung up without one?",
      "How long did it take you to call each one back, and how many did you reach?",
      "Which of them were customers, and which were suppliers, sales calls or spam?",
    ],
    after: [
      "That one week tells you whether the problem is mornings on site, evenings, or callers who never leave a message, and each has a different fix.",
    ],
  },
  {
    heading: "Fix the voicemail greeting",
    paragraphs: [
      "Most greetings say the business name and \u201cleave a message.\u201d A better one sets an expectation and gives the caller something to do.",
    ],
    bullets: [
      "Say who they reached, and that you are probably on a job right now.",
      "Give a real callback window you can keep, such as \u201cI return calls at noon and after 4 PM.\u201d",
      "Ask for what you need to quote or book: their name, the area they are in and what the job is.",
      "Offer another way in: a text to the same number, or the booking or contact page on your website.",
      "Keep it short. A long greeting gives a busy caller a reason to hang up.",
    ],
  },
  {
    heading: "Reply fast to the callers who do not leave a message",
    paragraphs: [
      "A caller who hangs up without a voicemail still left you a number. A short text back, sent as soon as you can after the missed call, tells them they reached a real business and when to expect you.",
      "Keep that text about their call: who you are, that you saw the call, and when you will call back or how they can book. Many business phone systems and apps can send a reply like this automatically.",
      "If the text starts promoting offers or discounts, it becomes a commercial message and Canada's Anti-Spam Legislation (CASL) applies. The CASL checklist on this site walks through consent, identification and unsubscribe in plain language.",
    ],
  },
  {
    heading: "Set callback windows you can keep",
    paragraphs: [
      "Returning calls \u201cwhen I get a minute\u201d usually means at the end of a long day. Pick two or three short windows a day, put them in your calendar, and say them in your greeting and your text back.",
      "If someone else in the business can return calls, write down who covers which window and what they can book or promise without you.",
    ],
  },
  {
    heading: "Give callers a way to book without you",
    paragraphs: [
      "Some callers would rather not wait for a callback at all. A booking link, or a contact form that gets a fast written reply, lets them pick a time or describe the job while you are still on the ladder.",
      "This is the written side of the front office, and it is where an AI assistant helps most: it replies to the text, email or form in your voice, asks for the details you need, and books a time in your calendar inside limits you set.",
    ],
  },
  {
    heading: "Decide what counts as urgent",
    paragraphs: [
      "Write down which calls cannot wait for a callback window in your trade, such as no heat in winter or water that will not shut off, and how those reach you personally. The after-hours guide on this site covers the options, including on-call rotations and safety messages.",
    ],
  },
];

const FAQS: ArticleFaq[] = [
  {
    q: "Should I text back every missed call?",
    a: "If your business line is mostly customers, a short text back to each missed call is a simple way to keep the caller from moving on to the next number. Keep it about their call, say who you are and when you will call back, and leave suppliers and spam off any automatic list if your phone system allows it.",
  },
  {
    q: "Is a missed-call text allowed under CASL?",
    a: "A text that only replies to someone's call is different from a promotion. Once a text encourages the customer to buy or book an offer, CASL's rules on consent, identification and unsubscribe apply. This is general information, not legal advice; the CASL checklist on this site links the official guidance.",
  },
  {
    q: "How fast should I call back?",
    a: "As soon as you reasonably can, and always when you said you would. The point of the greeting and the text back is to set an expectation you can keep.",
  },
  {
    q: "Can an AI assistant answer my phone?",
    a: "The core builds cover your written front office: email, messages, quotes, bookings and follow-ups. If you want calls answered too, an AI voice assistant is available as an add-on. It is scoped to your call volume and how you want calls handled, and priced in writing before any work starts.",
  },
];

export default function MissedCallsGuidePage() {
  return (
    <GuideArticle
      guide={MISSED_CALLS_GUIDE}
      eyebrow="Guide · Missed calls"
      title="Missed calls: how to stop losing jobs when you cannot pick up"
      intro="If you run a trade or a service business, you cannot answer the phone with your hands full, behind the wheel or in a customer's basement. The caller does not know that. They only know nobody picked up. This guide walks through practical, low-cost ways to make sure a missed call does not become a missed job, starting with the ones you can set up today."
      sections={SECTIONS}
      tool={{
        afterSection: 1,
        heading: "What are your missed calls worth?",
        text: "Put your week's numbers into the missed call calculator: calls missed, how many would have booked, and your average job. It shows the math and a monthly figure.",
        href: "/calculators/missed-calls",
        label: "Work out what missed calls cost you",
      }}
      faqs={FAQS}
      related={[
        { label: "Fix a Leak: your inbox and calendar, handled (C$999)", href: "/services/fix-a-leak" },
        { label: "Enquiries that arrive after hours", href: "/guides/after-hours-call-coverage" },
        { label: "Texting customers in Canada: CASL basics", href: "/guides/texting-customers-casl" },
        { label: "Calculator: what missed calls cost you", href: "/calculators/missed-calls" },
      ]}
      contactHref="/contact?offer=fix-a-leak"
    />
  );
}
