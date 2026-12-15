import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import SolutionPage from "@/components/SolutionPage";
import { FIX_A_LEAK, DIGITAL_ARM } from "@/lib/tiers";

export const metadata: Metadata = pageMetadata({
  title: "Booking and Appointment Reminders for GTA Clinics and Studios",
  description: "For clinics, studios and other appointment-based businesses in the GTA: an AI assistant that books into your calendar, confirms, reminds and follows up. From C$999.",
  path: "/solutions/online-booking-reminders"
});

export default function OnlineBookingRemindersPage() {
  return (
    <SolutionPage
      path="/solutions/online-booking-reminders"
      eyebrow="Clinics and studios · Booking and reminders"
      title="Booking, reminders and follow-up for clinics and studios in the GTA."
      intro="For appointment-based businesses, the calendar is the business. Every back-and-forth message to find a time, every reminder sent by hand and every no-show eats into the day. For clinics, studios and other appointment-based businesses across Vaughan and the GTA, an AI assistant can book straight into your calendar, confirm and remind, and follow up afterwards."
      problemsHeading="Where appointment businesses lose time"
      problems={[
        {
          title: "Booking by back-and-forth.",
          desc: "Customers trade several messages to pick a time, and some give up before they land on one."
        },
        {
          title: "Reminders sent by hand, or not at all.",
          desc: "When reminders depend on someone remembering, they get missed on the busiest days, which is when a no-show hurts most."
        },
        {
          title: "Front desk time goes to the inbox.",
          desc: "Rescheduling requests and everyday questions pull you or your staff away from the people in front of you."
        },
        {
          title: "After the visit, silence.",
          desc: "Rebooking, follow-up and review requests are the first things to slip when the day is full."
        }
      ]}
      fixHeading="What the fix looks like"
      fixIntro="An assistant that works with the calendar you already use, inside rules you set."
      fixPoints={[
        "Enquiries answered quickly in your voice, with appointments booked straight into your calendar.",
        "Confirmations and reminders sent before each visit without anyone sending them by hand.",
        "Everyday questions, such as hours, location details you choose to share and what to bring, answered consistently.",
        "Follow-ups and review requests after completed visits, with The Digital Arm.",
        "Guardrails set with you: what it may send, and what it must ask you about first."
      ]}
      fitHeading="Which package fits"
      fits={[
        { tier: FIX_A_LEAK, why: "If the inbox and calendar are the bottleneck: draft replies in your voice, fast answers to everyday enquiries and appointments booked into your calendar." },
        { tier: DIGITAL_ARM, why: "Adds appointment scheduling end to end, including confirmations and reminders, customer conversations on WhatsApp, follow-ups, review requests and a morning briefing." },
      ]}
      fitNotes={[
        "Built for Canadian rules: consent records, sender identification and unsubscribe handling are set up as part of the build, in line with CASL."
      ]}
      faqs={[
        {
          q: "Do I need new booking software?",
          a: "Not necessarily. Your assistant is connected to your email, your calendar and the systems you already use. If an existing tool needs extra connection work, that is scoped and priced in your proposal."
        },
        {
          q: "Does it send reminders automatically?",
          a: "With The Digital Arm, yes: scheduling is handled end to end, including confirmations and reminders, in wording you approve."
        },
        {
          q: "My clinic handles health information. Is this suitable?",
          a: "Raise it in your free assessment. We will look at what the assistant should and should not touch before anything is built, and give you an honest answer, including “not yet” if that is the right one."
        },
        {
          q: "Who owns the assistant and the data?",
          a: "You do. The assistant is built in your accounts, on tools you own, and you pay the AI provider directly. Your assistant, your accounts and your data stay yours."
        },
        {
          q: "How long does it take?",
          a: "Every build is complete within one month of kickoff, with most of the value live in the first two weeks."
        }
      ]}
      related={[
        {
          label: "Front office checklist",
          href: "/guides/front-office-checklist",
          desc: "Calls, bookings, enquiries, invoicing and ownership, in one short checklist."
        },
        {
          label: "See the Fix a Leak demo",
          href: "/services/fix-a-leak#demo",
          desc: "Click through one late-night enquiry, from inbox to booked job."
        },
        {
          label: "Texting customers: CASL basics",
          href: "/guides/texting-customers-casl",
          desc: "Consent, identification and unsubscribe, from official sources."
        },
        {
          label: "Take the two minute quiz",
          href: "/quiz",
          desc: "Find out where your front office is slipping."
        }
      ]}
      contactHref="/contact?offer=digital-arm"
      bannerTitle="Want your calendar to run itself?"
      bannerTier={DIGITAL_ARM}
    />
  );
}
