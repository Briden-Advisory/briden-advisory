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
    heading: "Missed calls",
    items: [
      "Do you know how many calls you missed last week, including evenings and weekends?",
      "When a call goes to voicemail, does the caller get any reply, or do they move on to the next company on the list?",
      "Would a text within seconds, in words you approve, keep that conversation with you?",
    ],
  },
  {
    heading: "After hours",
    items: [
      "Who answers the calls you cannot get to in the evenings and on weekends?",
      "If an assistant answered, would it say up front that it is an assistant, book real appointments, and pass anything urgent to a person?",
    ],
  },
  {
    heading: "Booking",
    items: [
      "Do customers have to trade calls and messages to pick a time?",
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
    // TODO(Bertram copy): phone reference, replacement copy pending Bertram draft + Chris approval.
    // Missed-call guide: the whole guide (title, intro, checklist and answers) is about phone calls; decide whether to rework, keep as general information, or unlink.
    <GuideChecklist
      guide={MISSED_CALL_GUIDE}
      eyebrow="Guide · Fix a Leak"
      title="Where do the calls go? A missed-call checklist for small business owners"
      intro="If you work in the trades, home services or another appointment-based business, your day belongs to the work customers pay for. The phone does not wait for a good moment. Use this checklist to see where calls and follow-up are slipping."
      sections={SECTIONS}
      answersHeading="What to do with your answers"
      answers={[
        "Pick the one box that hurts most. If it is the inbox, the calendar or everyday enquiries, Fix a Leak is C$1,000, fixed: your inbox and calendar, handled.",
        "The assistant does not answer your phone yet. If unanswered calls are your main leak, we will say so in the free assessment and point you at the right fix.",
      ]}
      offerHref="/services/fix-a-leak"
      offerLabel="See everything in Fix a Leak"
      contactHref="/contact?offer=fix-a-leak"
    />
  );
}
