import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { CASL_GUIDE } from "@/lib/guides";
import { CASL_LINE } from "@/lib/tiers";
import GuideChecklist, { type ChecklistSection } from "@/components/GuideChecklist";

export const metadata: Metadata = pageMetadata({
  title: CASL_GUIDE.title,
  description: CASL_GUIDE.description,
  path: CASL_GUIDE.href,
});

const SECTIONS: ChecklistSection[] = [
  {
    heading: "Does CASL apply to the message?",
    items: [
      "Is one purpose of the message to encourage the customer to buy, book or take up an offer? If so, it is a commercial electronic message (CEM). (CRTC FAQ)",
      "Is it going to an electronic address, such as a mobile number by text, an email address, or a direct message? Text messages count. (CRTC FAQ)",
      "Is it a live or automated phone call? Calls are covered by the Unsolicited Telecommunications Rules instead, not CASL. (CRTC FAQ)",
    ],
  },
  {
    heading: "Consent",
    items: [
      "Do you have express consent: the customer took a positive step to say yes, such as ticking a blank box? Pre-checked boxes do not count, and silence is not consent. (CRTC FAQ)",
      "Do you keep a record of how and when each customer said yes? The onus is on the sender to prove consent. (CRTC FAQ; CRTC Information Bulletin 2012-548)",
      "If you are relying on implied consent instead, is it still within its window? A purchase gives implied consent for two years; an inquiry gives it for six months. (CASL, subsection 10(10))",
      "Is the message solely a quote or estimate the customer asked for, or solely about a transaction already under way? Those messages do not need consent, but they still need identification and an unsubscribe option. (CASL, subsection 6(6))",
    ],
  },
  {
    heading: "Identification",
    items: [
      "Does every commercial message say who it is from, including anyone it is sent on behalf of? (CRTC FAQ)",
      "Does it include contact information, including a mailing address that stays valid for at least 60 days after sending? A home-based business can use another valid mailing address, such as a P.O. Box. (CRTC FAQ)",
    ],
  },
  {
    heading: "Unsubscribe",
    items: [
      "Does every commercial message include a simple way to unsubscribe, such as replying STOP or a link? (CRTC FAQ)",
      "Does the unsubscribe option keep working for at least 60 days after the message is sent? (CRTC FAQ)",
      "Are unsubscribe requests honoured without delay, and no later than 10 business days? (CASL, section 11; CRTC FAQ)",
    ],
  },
];

export default function TextingCustomersCaslPage() {
  return (
    <GuideChecklist
      guide={CASL_GUIDE}
      eyebrow="Guide · The Digital Arm"
      title="Texting customers in Canada: a CASL checklist for small businesses"
      intro="Canada's Anti-Spam Legislation (CASL) covers commercial texts as well as email. If you send a promotion, a seasonal offer or a “we miss you” message by text or email, three rules apply. This checklist walks through them in plain language. It is general information, not legal advice; for your own situation, read the official guidance linked below or ask a lawyer."
      sections={SECTIONS}
      answersHeading="Why it matters, and where The Digital Arm fits"
      answers={[
        "Penalties under CASL can reach C$1 million per violation for an individual and C$10 million for a business. (CRTC FAQ)",
        CASL_LINE,
        "The Digital Arm is your CRM, booking, follow-up automations, and review engine, built with you and managed by us: C$1,500 to build, then C$650 a month. Month to month. Commit for 12 months and the monthly fee is C$585.",
      ]}
      offerHref="/services/digital-arm"
      offerLabel="See how the Digital Arm works"
      contactHref="/contact?offer=digital-arm"
      sources={[
        {
          label: "CRTC, Frequently Asked Questions about Canada's Anti-Spam Legislation",
          href: "https://crtc.gc.ca/eng/com500/faq500.htm",
        },
        {
          label: "Canada's Anti-Spam Legislation (S.C. 2010, c. 23), sections 6, 10 and 11",
          href: "https://laws-lois.justice.gc.ca/eng/acts/E-1.6/",
        },
        {
          label: "CRTC Compliance and Enforcement Information Bulletin 2012-548",
          href: "https://crtc.gc.ca/eng/archive/2012/2012-548.htm",
        },
        {
          label: "Government of Canada, fightspam.gc.ca",
          href: "https://fightspam.gc.ca",
        },
      ]}
    />
  );
}
