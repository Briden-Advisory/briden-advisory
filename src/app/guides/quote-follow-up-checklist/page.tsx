import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import GuideChecklist, { type ChecklistSection } from "@/components/GuideChecklist";

export const metadata: Metadata = pageMetadata({
  title: "Quote follow-up checklist for small business owners",
  description:
    "Most quotes do not get a no. They get silence. A short checklist for small businesses to see whether quotes and follow-up are slipping.",
  path: "/guides/quote-follow-up-checklist",
});

const SECTIONS: ChecklistSection[] = [
  {
    heading: "Sending the quote",
    items: [
      "Does a quote go out the same day, or after dinner?",
      "Do you use templates built around how you actually price work, or start each quote from scratch?",
      "Once the job is done, does the invoice follow promptly, or wait for a paperwork session later?",
    ],
  },
  {
    heading: "When the quote goes quiet",
    items: [
      "When a quote goes quiet, does anyone follow up, politely, until there is an answer?",
      "Is the follow-up in wording you approve first, so it checks in without feeling pushy?",
      "Do quotes sit because following up feels pushy, while the customer books whoever chased them?",
    ],
  },
  {
    heading: "Knowing where quotes stand",
    items: [
      "Do you know which quotes are still waiting for an answer?",
      "Does every quote get followed up without you chasing it?",
    ],
  },
];

export default function QuoteFollowUpChecklistPage() {
  return (
    <GuideChecklist
      eyebrow="Guide · Fix a Leak"
      title="Quotes that went quiet: a follow-up checklist for small business owners"
      intro="Most quotes do not get a no. They get silence, and following up feels pushy, so they sit. Use this checklist to see whether quotes go out promptly and whether anyone follows up until there is an answer."
      sections={SECTIONS}
      answersHeading="What to do with your answers"
      answers={[
        "A Fix a Leak job can set up a short follow-up routine, in wording you approve first, that checks in politely until there is an answer, so the work you already quoted has a fair chance to close. It is one scoped fix, at a fixed price agreed in writing before we start, with a finish line you can check.",
      ]}
      offerHref="/services/fix-a-leak"
      offerLabel="See the Fix a Leak jobs"
      contactHref="/contact?offer=fix-a-leak"
    />
  );
}
