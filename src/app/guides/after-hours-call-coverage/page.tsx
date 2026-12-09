import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { AFTER_HOURS_GUIDE } from "@/lib/guides";
import GuideChecklist, { type ChecklistSection } from "@/components/GuideChecklist";

export const metadata: Metadata = pageMetadata({
  title: AFTER_HOURS_GUIDE.title,
  description: AFTER_HOURS_GUIDE.description,
  path: AFTER_HOURS_GUIDE.href,
});

const SECTIONS: ChecklistSection[] = [
  {
    heading: "Start with the enquiries you get",
    items: [
      "Do you know how many enquiries arrive after hours by email, web form and message, and how many of them are urgent? The time stamps in your inbox are a good place to start.",
      "Have you written down what counts as urgent for your trade, such as water that will not shut off or no heat in winter, and what can wait until morning?",
      "Whatever option you use, does your reply tell anyone who smells gas to leave right away and call 911 or the gas utility from a safe place, and anyone whose carbon monoxide alarm is sounding to go outside and call 911? That is what Enbridge Gas tells customers to do. (Enbridge Gas)",
    ],
  },
  {
    heading: "Holding replies and urgent alerts",
    items: [
      "Does every after-hours enquiry get a first reply within minutes, saying who you are and when you will follow up? A message that is not read until morning is still an unanswered enquiry.",
      "Does the reply offer to book a callback or a visit time, so the customer has something to say yes to?",
      "If a reply also promotes an offer, CASL applies; see the CASL checklist on this site. (CRTC FAQ)",
      "Are urgent enquiries flagged to your mobile only during the hours you choose, and is there a plan for when you cannot pick up, such as on another job or asleep?",
    ],
  },
  {
    heading: "An on-call rotation",
    items: [
      "If employees take turns on call, does everyone know the schedule, how urgent enquiries reach the person on call, and who backs them up?",
      "Do you know when on-call time counts as work? In Ontario, an employee who is on call away from the workplace is generally not considered to be working unless they are called in. (Ontario, Your guide to the Employment Standards Act: Hours of work)",
      "If someone who regularly works more than three hours a day is called in and works less than three hours, the three hour rule may require you to pay at least three hours. Check how it applies to your crew. (Employment Standards Act, 2000, section 21.2; ESA Policy and Interpretation Manual)",
      "Some industries and jobs have special rules or exemptions under the ESA. Have you checked whether your trade is one of them? (Ontario, Your guide to the Employment Standards Act: Hours of work)",
    ],
  },
  {
    heading: "Someone else covering the inbox",
    items: [
      "Does the person or service know your services, your service area, and your list of what counts as urgent?",
      "Can they book jobs into your calendar, or do they only take messages that wait until morning?",
      "Are calls recorded? If so, callers must be told that the call is recorded and why, and recordings need appropriate safeguards and should be kept only as long as needed. (Office of the Privacy Commissioner of Canada)",
      "If you contract out any part of customer contact, have you confirmed the provider follows the same privacy rules? Businesses that contract out call centre and similar services must make sure those third parties follow the rules. (Office of the Privacy Commissioner of Canada)",
    ],
  },
  {
    heading: "An AI assistant",
    items: [
      "Does it say up front that it is an assistant, not a person?",
      "Does it book real appointments into your calendar and pass anything urgent to you personally, using the same urgent list as everyone else?",
      "Does it work inside limits you set, with anything sensitive, unusual or above your approval limits waiting for you?",
      "Does someone review the enquiries it handled and update its answers when your services, hours or prices change?",
    ],
  },
];

export default function AfterHoursCallCoveragePage() {
  return (
    <GuideChecklist
      guide={AFTER_HOURS_GUIDE}
      eyebrow="Guide · After hours"
      title="Enquiries that arrive after hours"
      intro="Customers do their research at night. The quote request sent at 9 PM does not want to wait until morning, and the business that answers it, even with a holding reply that books a callback, starts the next day ahead. An AI assistant covers the written front office after hours: it answers, it books, and it leaves you a short list of what needs you personally. This checklist walks through the options and the questions to ask of each, with official sources linked below where rules apply. It is general information, not legal or employment advice."
      sections={SECTIONS}
      answersHeading="Which option fits"
      answers={[
        "There is no single right answer. The right mix depends on how many after-hours enquiries you get, how many of them are urgent, and whether you have a crew who can take turns on call.",
        "The core builds cover your written front office: email, messages, quotes, bookings and follow-ups. If you want calls answered too, an AI voice assistant is available as an add-on. It is scoped to your call volume and how you want calls handled, and priced in writing before any work starts.",
      ]}
      offerHref="/services"
      offerLabel="See the three tiers"
      contactHref="/contact"
      sources={[
        {
          label: "Enbridge Gas, Safety (smell gas or hear a carbon monoxide alarm)",
          href: "https://www.enbridgegas.com/safety",
        },
        {
          label: "Enbridge Gas, Natural gas home safety tips (PDF)",
          href: "https://www.enbridgegas.com/-/media/Extranet-Pages/Safety/safety-information-sheet.pdf",
        },
        {
          label: "Government of Ontario, Your guide to the Employment Standards Act: Hours of work",
          href: "https://www.ontario.ca/document/your-guide-employment-standards-act-0/hours-work",
        },
        {
          label: "Government of Ontario, ESA Policy and Interpretation Manual, Part VII.1: Three hour rule",
          href: "https://www.ontario.ca/document/employment-standard-act-policy-and-interpretation-manual/part-vii1-three-hour-rule",
        },
        {
          label: "Office of the Privacy Commissioner of Canada, Recording of customer telephone calls",
          href: "https://www.priv.gc.ca/en/privacy-topics/surveillance/02_05_d_14/",
        },
        {
          label: "CRTC, Frequently Asked Questions about Canada's Anti-Spam Legislation",
          href: "https://crtc.gc.ca/eng/com500/faq500.htm",
        },
      ]}
    />
  );
}
