import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { QUOTE_FOLLOW_UP_GUIDE } from "@/lib/guides";
import GuideChecklist, { type ChecklistSection } from "@/components/GuideChecklist";

export const metadata: Metadata = pageMetadata({
  title: QUOTE_FOLLOW_UP_GUIDE.title,
  description: QUOTE_FOLLOW_UP_GUIDE.description,
  path: QUOTE_FOLLOW_UP_GUIDE.href,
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
      guide={QUOTE_FOLLOW_UP_GUIDE}
      eyebrow="Guide · The Digital Arm"
      title="Quotes that went quiet: a follow-up checklist for small business owners"
      intro="Most quotes do not get a no. They get silence, and following up feels pushy, so they sit. Use this checklist to see whether quotes go out promptly and whether anyone follows up until there is an answer."
      sections={SECTIONS}
      answersHeading="What to do with your answers"
      answers={[
        "The Digital Arm includes automatic follow-up on quotes that have gone quiet, inside guardrails you set: it drafts, you approve anything above your limits. The Digital Arm is C$2,000, fixed: everything in Fix a Leak, plus quotes, bookings and follow-ups, done.",
      ]}
      offerHref="/services/digital-arm"
      offerLabel="See everything in The Digital Arm"
      contactHref="/contact?offer=digital-arm"
    />
  );
}
