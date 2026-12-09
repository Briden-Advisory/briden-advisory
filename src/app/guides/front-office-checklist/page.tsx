import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import GuideChecklist, { type ChecklistSection } from "@/components/GuideChecklist";

export const metadata: Metadata = pageMetadata({
  title: "Front office checklist for owner-operators",
  description:
    "Could a front office run while you work? A short checklist for owner-operators of appointment-based businesses: calls, bookings, enquiries, invoicing and ownership.",
  path: "/guides/front-office-checklist",
});

const SECTIONS: ChecklistSection[] = [
  {
    heading: "Calls",
    items: [
      "Are calls answered when you cannot get to them: after hours, overflow, and while you are on a job?",
      "If an AI voice assistant answered, would it introduce itself honestly as an assistant, book real appointments, and pass emergencies straight to a human?",
    ],
  },
  {
    heading: "Bookings",
    items: [
      "Can customers set appointments or book online without phone tag?",
      "Does your website, if you have one, let people book?",
    ],
  },
  {
    heading: "Enquiries",
    items: [
      "Are enquiries checked and prioritized, so your time goes to the work most likely to pay?",
      "Does yesterday's enquiry get a follow-up today?",
    ],
  },
  {
    heading: "Invoicing",
    items: ["Do invoices go out as routine, or wait until Sunday night?"],
  },
  {
    heading: "Ownership and control",
    items: [
      "Are the tools in your accounts and in your name, so the setup keeps working whether or not you stay in touch with whoever built it?",
      "Are the guardrails clear: it never quotes a price it was not given, and it never promises what your business cannot deliver?",
      "Is someone keeping it running and up to date, so it is not another job on your list?",
      "Do you know what it costs each month, including usage?",
    ],
  },
];

export default function FrontOfficeChecklistPage() {
  return (
    <GuideChecklist
      eyebrow="Guide · The Digital Arm"
      title="Could a front office run while you work? A checklist for owner-operators"
      intro="If you run an appointment-based business on your own or with a small crew, your day is the work itself: on site, on the tools, with customers. Admin left for later tends to pile up for evenings and weekends. Use this checklist to see what a front office could take off your plate."
      sections={SECTIONS}
      answersHeading="What to do with your answers"
      answers={[
        "The Digital Arm is your CRM, booking, follow-up automations, and review engine, built with you and managed by us: C$1,500 to build, then C$650 a month. You keep doing the work your customers pay for. Your digital arm handles the rest.",
        "If calls are the box that hurts most, One Front Door is everything in The Digital Arm, plus an AI voice assistant that answers your phone around the clock.",
      ]}
      offerHref="/services/digital-arm"
      offerLabel="See how the Digital Arm works"
      contactHref="/contact?offer=digital-arm"
    />
  );
}
