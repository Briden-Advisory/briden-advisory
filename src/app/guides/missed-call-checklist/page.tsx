import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { MISSED_CALL_GUIDE } from "@/lib/guides";
import GuideChecklist, { type ChecklistSection } from "@/components/GuideChecklist";

export const metadata: Metadata = pageMetadata({
  title: MISSED_CALL_GUIDE.title,
  description: MISSED_CALL_GUIDE.description,
  path: MISSED_CALL_GUIDE.href,
});

const SECTIONS: ChecklistSection[] = [
  {
    heading: "Enquiries that wait",
    items: [
      "Do you know how many enquiries came in last week by email, web form and message, including evenings and weekends?",
      "How long did the slowest one wait for a first reply?",
      "When an enquiry sits unanswered, does the customer get any reply, or do they move on to the next company on the list?",
      "Would a first reply within minutes, in words you approve, keep that conversation with you?",
    ],
  },
  {
    heading: "After hours",
    items: [
      "Who replies to the enquiries that arrive in the evenings and on weekends?",
      "If an assistant replied, would it say up front that it is an assistant, book real appointments, and pass anything urgent to a person?",
    ],
  },
  {
    heading: "Booking",
    items: [
      "Do customers have to trade messages back and forth to pick a time?",
      "Do reminders go out before each visit without you sending them?",
    ],
  },
  {
    heading: "Quotes and follow-up",
    items: [
      "Does a quote go out the same day, or after dinner?",
      "When a quote goes quiet, does anyone follow up, politely, until there is an answer?",
    ],
  },
  {
    heading: "Past customers",
    items: [
      "Have past customers heard from you lately?",
      "Does every finished job ask for a review?",
    ],
  },
  {
    heading: "Tools and team",
    items: [
      "Do you know which AI tools would earn their keep and which would sit unused?",
      "Does your team use the tools you already have, or route around them?",
    ],
  },
];

export default function MissedCallChecklistPage() {
  return (
    <GuideChecklist
      guide={MISSED_CALL_GUIDE}
      eyebrow="Guide · Fix a Leak"
      title="The enquiry you answered too late"
      intro="Every contractor has a version of this story: a good job, a fair price, and a customer who went with someone else because their message got an answer in twenty minutes and yours took two days. This guide is about closing that gap with an assistant that replies in your voice, inside your rules, while you are doing the work only you can do. Use this checklist to see where enquiries and follow-up are slipping."
      sections={SECTIONS}
      answersHeading="What to do with your answers"
      answers={[
        "Pick the one box that hurts most. If it is the inbox, the calendar or everyday enquiries, Fix a Leak is C$1,000, fixed: your inbox and calendar, handled.",
        "The core builds cover your written front office: email, messages, quotes, bookings and follow-ups. If you want calls answered too, an AI voice assistant is available as an add-on. It is scoped to your call volume and how you want calls handled, and priced in writing before any work starts.",
      ]}
      offerHref="/services/fix-a-leak"
      offerLabel="See everything in Fix a Leak"
      contactHref="/contact?offer=fix-a-leak"
    />
  );
}
