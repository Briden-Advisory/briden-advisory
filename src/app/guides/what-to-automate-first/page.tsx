import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { AUTOMATE_FIRST_GUIDE } from "@/lib/guides";
import GuideArticle, { type ArticleFaq, type ArticleSection } from "@/components/GuideArticle";

export const metadata: Metadata = pageMetadata({
  title: AUTOMATE_FIRST_GUIDE.title,
  description: AUTOMATE_FIRST_GUIDE.description,
  path: AUTOMATE_FIRST_GUIDE.href,
});

const SECTIONS: ArticleSection[] = [
  {
    heading: "Write down a week of repeat work",
    paragraphs: [
      "Keep a note on your phone for one normal week. Every time you or your staff do a front office task, jot down what it was and roughly how long it took. Do not try to judge it yet.",
    ],
    bullets: [
      "Replying to enquiries and answering the same questions about hours, service area and pricing",
      "Booking, confirming and rescheduling appointments",
      "Writing quotes and chasing the ones that went quiet",
      "Asking for reviews after a finished job",
      "Sending invoices and reminding people who have not paid",
      "Sorting the inbox, supplier email and paperwork",
    ],
  },
  {
    heading: "Score each task",
    paragraphs: ["For each task on the list, ask five questions. The best first candidates score well on most of them."],
    bullets: [
      "How often does it happen? Daily work beats a once-a-month job.",
      "How long does it take each time, including the switching back and forth?",
      "What does it cost when it slips? A lost job or a late payment matters more than a tidy folder.",
      "Is it the same steps most of the time, or does every case need judgment?",
      "What happens if it is done wrong? Low-risk work is the place to start.",
    ],
  },
  {
    heading: "Good first candidates",
    paragraphs: [
      "In most small service businesses, a few tasks come up again and again because they are frequent, follow the same steps and cost real money when they slip:",
    ],
    bullets: [
      "Inbox triage, so the enquiries that matter are at the top and the rest is filed",
      "Draft replies to everyday enquiries, written in your voice and waiting for your one-tap approval",
      "Booking appointments into your calendar, with confirmations and reminders",
      "Following up on quotes that have gone quiet",
      "Review requests sent after a completed job",
      "Polite reminders on overdue invoices",
    ],
  },
  {
    heading: "Keep these with a person, for now",
    bullets: [
      "Complaints and anything emotional or sensitive",
      "Pricing exceptions, discounts and anything above the limits you set",
      "Urgent or safety-related calls and messages",
      "Decisions about hiring, credit or anything that has a big effect on a person",
    ],
    after: [
      "That does not mean automation cannot touch them. It can flag them, gather the details and put them in front of you, so the decision is still yours.",
    ],
  },
  {
    heading: "Start with one job, check it, then add the next",
    paragraphs: [
      "Pick the one task that scored best, set it up so it drafts rather than sends, and check its work every day for the first week or two. When you trust it, loosen the limits a little. Then pick the next task.",
      "Write the rules down in plain language: what it may send on its own, what it must ask you about, and who checks it. That one page is what keeps automation working for you instead of the other way round.",
    ],
  },
  {
    heading: "Match your first job to a starting point",
    paragraphs: ["The three fixed-price tiers line up with where most owners start:"],
    bullets: [
      "Inbox and calendar first: Fix a Leak, C$999. Triage, draft replies in your voice and appointments booked straight into your calendar.",
      "Quotes, bookings and follow-ups first: The Digital Arm, C$1,999. Everything in Fix a Leak, plus quotes drafted from your own price book, reminders, follow-up on quiet quotes and review requests.",
      "The whole front office: One Front Door, C$2,999. Everything in The Digital Arm, plus overdue invoice follow-up, supplier email and a simple view of every live enquiry, quote and job.",
    ],
    after: [
      "The optional care plan is C$149 a month after the first month. If you are not sure which fits, that is exactly what the free assessment is for.",
    ],
  },
];

const FAQS: ArticleFaq[] = [
  {
    q: "Do I need new software to automate my front office?",
    a: "Not usually. Your assistant is built on the AI platform you choose, such as Muse, ChatGPT, Claude, Gemini or Grok, in your own accounts, and connected to the email, calendar and systems you already use.",
  },
  {
    q: "Will automated replies sound robotic to my customers?",
    a: "They should not. The assistant is trained on how you write, and it drafts replies for your approval until you decide otherwise, so nothing reaches a customer that you have not cleared.",
  },
  {
    q: "How long does it take to set up?",
    a: "Every build is complete within one month of kickoff, with most of the value live in the first two weeks.",
  },
  {
    q: "What if my business is not ready for automation?",
    a: "Then the free assessment will say so. You get a written recommendation naming the right starting tier, or an honest \u201cnot yet.\u201d",
  },
];

export default function AutomateFirstGuidePage() {
  return (
    <GuideArticle
      guide={AUTOMATE_FIRST_GUIDE}
      eyebrow="Guide · Getting started"
      title="What to automate first in a small service business"
      intro="Every owner has a list of things they wish ran on their own. The trouble is picking where to start. Start in the wrong place and you spend weeks on something that saves ten minutes a month. This guide gives you a simple way to choose your first automation, based on your own week rather than someone else's sales pitch."
      sections={SECTIONS}
      tool={{
        afterSection: 2,
        heading: "What is that admin time costing you?",
        text: "Enter your hours a week on email, follow-up and admin, and what an hour of that time is worth. The admin time calculator shows the math and points you at the right starting tier.",
        href: "/calculators/admin-time",
        label: "Work out what manual admin costs you",
      }}
      faqs={FAQS}
      related={[
        { label: "Compare the three tiers and prices", href: "/services" },
        { label: "The Digital Arm: quotes, bookings and follow-ups, done (C$1,999)", href: "/services/digital-arm" },
        { label: "Front office checklist for owner-operators", href: "/guides/front-office-checklist" },
        { label: "Calculator: what manual admin and follow-up cost you", href: "/calculators/admin-time" },
      ]}
      contactHref="/contact"
    />
  );
}
