import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import GuideChecklist, { type ChecklistSection } from "@/components/GuideChecklist";

export const metadata: Metadata = pageMetadata({
  title: "Missed-call checklist for small business owners",
  description:
    "Where do the calls go? A short checklist for trades, home services and other appointment-based businesses to see where calls and follow-up are slipping.",
  path: "/guides/missed-call-checklist",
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
    <GuideChecklist
      eyebrow="Guide · Fix a Leak"
      title="Where do the calls go? A missed-call checklist for small business owners"
      intro="If you work in the trades, home services or another appointment-based business, your day belongs to the work customers pay for. The phone does not wait for a good moment. Use this checklist to see where calls and follow-up are slipping."
      sections={SECTIONS}
      answersHeading="What to do with your answers"
      answers={[
        "Pick the one box that hurts most. A Fix a Leak sprint is one scoped fix for that problem, with a finish line you can check; single-system sprints start at C$750. Not sure which box comes first? Start with the C$500 diagnostic and a written fix list.",
        "If you want every call answered, One Front Door includes an AI voice assistant that answers calls 24/7, plus missed-call text-back and after-hours coverage.",
      ]}
      offerHref="/services/fix-a-leak"
      offerLabel="See the Fix a Leak jobs"
      contactHref="/contact?offer=fix-a-leak"
    />
  );
}
