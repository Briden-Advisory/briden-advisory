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
    heading: "Start with the calls you get",
    items: [
      "Do you know how many calls come in after hours, and how many of them are urgent? Your phone provider's call log is a good place to start.",
      "Have you written down what counts as urgent for your trade, such as water that will not shut off or no heat in winter, and what can wait until morning?",
      "Whatever option you use, does it tell callers who smell gas to leave right away and call 911 or the gas utility from a safe place, and callers whose carbon monoxide alarm is sounding to go outside and call 911? That is what Enbridge Gas tells customers to do. (Enbridge Gas)",
    ],
  },
  {
    heading: "Voicemail, text-back and call forwarding",
    items: [
      "Voicemail: does the greeting say when you will call back and what to do in an emergency? A message that is not heard until morning is still a missed call.",
      "Missed-call text-back: does a caller who reaches voicemail get a text within seconds, in words you approve, saying who you are and when you will reply? If that text also promotes an offer, CASL applies; see the CASL checklist on this site. (CRTC FAQ)",
      "Call forwarding to your mobile: is it set to ring only during the hours you choose, and is there a plan for when you cannot pick up, such as on another job or asleep?",
    ],
  },
  {
    heading: "An on-call rotation",
    items: [
      "If employees take turns on call, does everyone know the schedule, how calls reach the person on call, and who backs them up?",
      "Do you know when on-call time counts as work? In Ontario, an employee who is on call away from the workplace is generally not considered to be working unless they are called in. (Ontario, Your guide to the Employment Standards Act: Hours of work)",
      "If someone who regularly works more than three hours a day is called in and works less than three hours, the three hour rule may require you to pay at least three hours. Check how it applies to your crew. (Employment Standards Act, 2000, section 21.2; ESA Policy and Interpretation Manual)",
      "Some industries and jobs have special rules or exemptions under the ESA. Have you checked whether your trade is one of them? (Ontario, Your guide to the Employment Standards Act: Hours of work)",
    ],
  },
  {
    heading: "A live answering service",
    items: [
      "Does the service know your services, your service area, and your list of what counts as urgent?",
      "Can it book jobs into your calendar, or does it only take messages that wait until morning?",
      "Are calls recorded? If so, callers must be told that the call is recorded and why, and recordings need appropriate safeguards and should be kept only as long as needed. (Office of the Privacy Commissioner of Canada)",
      "If you contract out call handling, have you confirmed the service follows the same privacy rules? Businesses that contract out call centre and similar services must make sure those third parties follow the rules. (Office of the Privacy Commissioner of Canada)",
    ],
  },
  {
    heading: "An AI voice assistant",
    items: [
      "Does it say up front that it is an assistant, not a person?",
      "Does it book real appointments into your calendar and pass urgent calls to a person, using the same urgent list as everyone else?",
      "Does it follow the same rules as any recorded call: telling callers the call is recorded and why? If it uses voiceprints to recognize callers, express consent may be required. (Office of the Privacy Commissioner of Canada)",
      "Does someone review the calls it handled and update its answers when your services, hours or prices change?",
    ],
  },
];

export default function AfterHoursCallCoveragePage() {
  return (
    // TODO(Bertram copy): phone reference, replacement copy pending Bertram draft + Chris approval.
    // After-hours guide: the whole guide (title, intro, checklist and answers) is about phone call coverage; decide whether to rework, keep as general information, or unlink.
    <GuideChecklist
      guide={AFTER_HOURS_GUIDE}
      eyebrow="Guide · Call coverage"
      title="Who answers after hours? Call coverage options for trades"
      intro="Calls do not stop at the end of the workday, and for a trade, an evening call can be a burst pipe or a furnace that quit. There are a few common ways to cover the phone after hours; each one trades off cost, effort and how the caller is treated. This checklist walks through the options and the questions to ask of each, with official sources linked below where rules apply. It is general information, not legal or employment advice."
      sections={SECTIONS}
      answersHeading="Which option fits"
      answers={[
        "There is no single right answer. The right mix depends on how many after-hours calls you get, how many of them are urgent, and whether you have a crew who can take turns on call.",
        "The AI assistants we build cover the written front office: email, messages, quotes, bookings and follow-ups. They do not answer your phone yet.",
        "If unanswered calls are your main leak, we will say so in the free assessment and point you at the right fix.",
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
