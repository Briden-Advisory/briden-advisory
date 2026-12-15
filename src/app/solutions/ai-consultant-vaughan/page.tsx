import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import SolutionPage from "@/components/SolutionPage";
import { FIX_A_LEAK, DIGITAL_ARM, ONE_FRONT_DOOR } from "@/lib/tiers";

export const metadata: Metadata = pageMetadata({
  title: "AI Consultant for Small Businesses in Vaughan",
  description: "An AI consultant based in Vaughan for small businesses across the GTA. A free 30 minute assessment, a written recommendation, and fixed-price builds from C$999.",
  path: "/solutions/ai-consultant-vaughan"
});

export default function AiConsultantVaughanPage() {
  return (
    <SolutionPage
      path="/solutions/ai-consultant-vaughan"
      eyebrow="Vaughan · AI consulting"
      title="An AI consultant for small businesses in Vaughan and across the GTA."
      intro="Briden Advisory is based in Vaughan and works with owner-operated businesses across the Greater Toronto Area: trades, home services and appointment-based businesses. The work starts from the problem your business actually has, not from a tool, and ends with an AI assistant that runs in your own accounts, at a fixed price, in writing."
      problemsHeading="Why owners in Vaughan call an AI consultant"
      problems={[
        {
          title: "Everyone says use AI. Nobody says for what.",
          desc: "You hear about AI every week, but the useful question is narrower: which jobs in your week could an assistant take, and which tools would sit unused."
        },
        {
          title: "The front office runs on you.",
          desc: "Enquiries, quotes, bookings and follow-ups wait until you are off the tools or done with clients. The work gets done late, or not at all."
        },
        {
          title: "Software you rent, data you do not own.",
          desc: "Many tools lock your front office into a monthly seat. If you leave, your setup and your history stay behind."
        },
        {
          title: "No time to learn it yourself.",
          desc: "Setting up an assistant properly means connecting your email and calendar, teaching it your business and setting rules. That is hours most owners do not have."
        }
      ]}
      fixHeading="How the work runs"
      fixIntro="The same four steps for every client, whichever tier you start with."
      fixPoints={[
        "A free 30 minute assessment about how your business actually runs. You get a written recommendation naming the right starting tier, or an honest “not yet.”",
        "The build: your assistant is connected, trained on your business and your voice, and tested against your real work. Every build is finished within one month of kickoff.",
        "Handover and training: you learn to run it in one session, with guardrails set where you want them. It drafts; you approve anything above the limits you set.",
        "After month one: run it yourself, or take the optional care plan and we keep it tuned as your business and the platforms change.",
        "It is built on the platform that fits your business: Muse, ChatGPT, Claude, Gemini or Grok, in your accounts, on tools you own."
      ]}
      fitHeading="Three fixed-price starting points"
      fits={[
        { tier: FIX_A_LEAK, why: "For owners whose inbox and calendar are the bottleneck: triage, draft replies in your voice, everyday enquiries answered and appointments booked." },
        { tier: DIGITAL_ARM, why: "For businesses that win work on quotes: quotes drafted from your price book, follow-up on quiet quotes, scheduling with reminders and review requests." },
        { tier: ONE_FRONT_DOOR, why: "For owners who want the whole front office handled to their spec, including overdue invoice follow-up, supplier email and a simple view of every live job." },
      ]}
      fitNotes={[
        "Every price is fixed and in writing before work starts. If you upgrade within six months, every dollar you have paid applies to the next tier."
      ]}
      faqs={[
        {
          q: "Do you only work with businesses in Vaughan?",
          a: "No. Briden Advisory serves small businesses across the Greater Toronto Area, from a base in Vaughan, Ontario."
        },
        {
          q: "Who will I actually work with?",
          a: "Chris Briden. Briden Advisory is founded and run by Chris, who brings twenty years of technology and sales leadership at BlackBerry, Red Hat, New Relic, Datadog, CloudBees and Docker to GTA small businesses."
        },
        {
          q: "What does the assessment cost?",
          a: "Nothing. It is a 30 minute conversation about how your business runs, and you get a written recommendation naming the right starting tier, or an honest “not yet.” There is no obligation."
        },
        {
          q: "Do I pay for the AI itself?",
          a: "Yes, directly to the provider, in your own account. You own the subscription, the data and the assistant. We never mark it up and never hold it."
        },
        {
          q: "Do I need to be technical?",
          a: "No. You learn to run your assistant in one training session, and the guardrails are set with you: what it may send, and what it must ask you about first."
        }
      ]}
      related={[
        {
          label: "Take the two minute quiz",
          href: "/quiz",
          desc: "Answer a few questions and see where your front office is slipping."
        },
        {
          label: "Front office checklist",
          href: "/guides/front-office-checklist",
          desc: "Could your front office run while you work? A short checklist."
        },
        {
          label: "See the three tiers",
          href: "/services",
          desc: "What each tier includes, with fixed prices."
        },
        {
          label: "About Chris Briden",
          href: "/about",
          desc: "How Briden Advisory works and who you will be working with."
        }
      ]}
      contactHref="/contact"
      bannerTitle="Not sure where AI fits in your business?"
    />
  );
}
