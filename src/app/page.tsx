// src/app/page.tsx: Briden Advisory, Consulting for GTA Small Businesses (Home)
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import TierPricing, { HowItWorksSteps } from "@/components/TierPricing";
import { AssessmentBlock, AssessmentHeroCard } from "@/components/AssessmentCta";
import { OFFER, OFFER_FAQS } from "@/lib/tiers";
import { ArrowRight, CheckCircle2 } from "lucide-react";

const PROOF_STATS = [
  {
    figure: "20+ years",
    label: "Experience in technology and leadership at BlackBerry, Red Hat, New Relic, Datadog, CloudBees and Docker.",
  },
  {
    figure: "AI, put to work",
    label: "At CloudBees, I brought AI into the Canadian business I ran. It helped us win business and took routine work off the team, and I helped roll the same approach out across the whole company. The business grew 25% a year for five years, to roughly $4M.",
  },
  {
    figure: "A tech stack that fits",
    label: "I have spent my career helping organizations choose the technology that was right for their business, not always the one I was selling, and putting the pieces together into a solution that works.",
  },
  {
    figure: "Outcomes Delivered",
    label: "I am accountable for the outcome, not just the pitch. The work is not done when the plan is presented; it is done when the result shows up in your business.",
  },
];

const WHO_I_HELP = [
  {
    title: "The enquiry that sat unanswered",
    desc: "A customer emails or messages you for a quote while you are on a job. By the time you see it that evening, they have booked someone else. It was never your work that lost the job; it was the reply that came too late.",
  },
  {
    title: "Quotes go out. Then radio silence.",
    desc: "You spend real time building an accurate quote, send it, and hear nothing back. Following up feels pushy, so quotes sit in the pile while the customer books whoever chased them. The work was won or lost after the quote, not in it.",
  },
  {
    title: "Paperwork eats your evenings",
    desc: "The day belongs to the work customers pay for, so invoicing, scheduling and follow-up land on your evenings and weekends. Sunday night on the couch with a laptop is not a back office. It is a warning sign.",
  },
  {
    title: "You need office help you cannot justify hiring",
    desc: "The admin work is real, but hiring means payroll, training and managing another person. You do not need another job as a manager. You need the work done. That is the gap I fill.",
  },
];

// The five approved FAQ additions first, then the earlier questions with
// answers updated to the new offer and fixed prices.
const FAQS = [
  ...OFFER_FAQS,
  {
    q: "Will my customers hate dealing with an AI?",
    a: "Most customers never think about it, because what they experience is your business answering quickly, in your voice, with the right information. Your assistant is trained on how you write and what you would say. It works inside limits you set, and anything sensitive, unusual or above your approval limits waits for you personally. What customers actually hate is waiting two days for a reply, and that is the problem this fixes.",
  },
  {
    q: "What will it cost?",
    a: "Prices are published and fixed: Fix a Leak is C$999, The Digital Arm is C$1,999 and One Front Door is C$2,999, in writing before work starts. The assessment is free. After your first month, the optional care plan is C$149 a month. You pay the AI provider directly for the platform itself, in your own account.",
  },
  {
    q: "Am I locked into a contract?",
    a: "No lock-in. Each tier is a fixed price for a build finished within one month of kickoff. The care plan is optional, and you can cancel any time. Your assistant, your accounts and your data stay yours either way.",
  },
  {
    q: "Do I have to change my systems?",
    a: "No. Your assistant is connected to your email and calendar and the systems you already use, and it is built in your own accounts, on tools you own.",
  },
  {
    q: "I am not technical. Is this just more software to babysit?",
    a: "No. Choosing the platform that fits a business your size, and setting it up, is the work. You learn to run it in one session, and the optional care plan keeps it tuned. If a tool needs constant babysitting, it is the wrong tool, and I will say so before you spend money on it.",
  },
];

export const metadata: Metadata = pageMetadata({
  absoluteTitle: "AI Consulting for GTA Small Businesses | Briden Advisory",
  description:
    "AI consulting for GTA small businesses, from Chris Briden in Vaughan: your own AI assistant, set up and trained for your business, in your accounts. Fixed prices from C$999.",
  path: "/",
});

export default function HomePage() {
  return (
    <div className="min-h-screen bg-paper text-ink">
      <Navbar />
      <main>

      {/* Hero: headline and intro on the left, the free assessment card on
          the right (desktop). On mobile the order is headline, intro,
          assessment card, "See the prices", then Chris's photo, so the card
          is as close to the top as possible. DOM order follows mobile; the
          md: placement puts "See the prices" back under the intro on desktop. */}
      <section className="border-b border-line">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-6 pb-10 sm:py-16 lg:py-20 grid md:grid-cols-[1fr_minmax(0,24rem)] lg:grid-cols-[1fr_minmax(0,26rem)] gap-x-10 lg:gap-x-14 gap-y-5 md:gap-y-8 items-start">
          <div className="max-w-2xl md:col-start-1 md:row-start-1 md:self-end">
            <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.18em] text-navy">
              AI Consulting for Small Businesses · Greater Toronto Area
            </p>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.4rem] font-bold leading-[1.08] text-navy-ink mt-3 sm:mt-5">
              I help small businesses scale with AI.
            </h1>
            <p className="text-base sm:text-lg text-ink-soft leading-relaxed mt-4 sm:mt-6">
              Most small businesses do not lose work on the tools. They lose it
              in the inbox: the enquiry answered two days late, the quote that
              never went out, the follow-up nobody sent. Briden Advisory builds
              you an AI assistant, on the platform that fits your business, that
              handles that work in your accounts, in your voice, inside rules
              you set.
            </p>
          </div>
          <div className="md:col-start-2 md:row-start-1 md:row-span-2 md:self-center">
            <AssessmentHeroCard />
          </div>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-4 md:col-start-1 md:row-start-2 md:self-start">
            <Link
              href="#pricing"
              className="inline-flex items-center justify-center px-6 py-3 rounded-md border border-line text-navy-deep font-semibold hover:bg-mist transition"
            >
              See the prices
            </Link>
            <div className="hidden md:flex items-center gap-3">
              <Image
                src="/chris-briden.jpg"
                alt="Chris Briden"
                width={56}
                height={56}
                className="rounded-full border border-line shadow-sm object-cover w-14 h-14"
                priority
              />
              <div>
                <p className="text-sm font-semibold text-navy-ink">Chris Briden</p>
                <p className="text-xs text-ink-soft mt-0.5">Serving the GTA · Vaughan, Ontario</p>
              </div>
            </div>
          </div>
          <div className="md:hidden text-center mt-2">
            <Image
              src="/chris-briden.jpg"
              alt="Chris Briden"
              width={150}
              height={150}
              className="rounded-full border border-line shadow-sm mx-auto object-cover"
            />
            <p className="text-sm font-semibold text-navy-ink mt-4">Chris Briden</p>
            <p className="text-xs text-ink-soft mt-0.5">Serving the GTA · Vaughan, Ontario</p>
          </div>
        </div>
      </section>

      {/* Trust strip */}
      <section className="border-b border-line">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 grid sm:grid-cols-3 gap-4">
          <p className="flex items-center gap-2.5 font-semibold text-navy-deep">
            <CheckCircle2 className="w-5 h-5 text-navy shrink-0" />
            One person to call: me
          </p>
          <p className="flex items-center gap-2.5 font-semibold text-navy-deep">
            <CheckCircle2 className="w-5 h-5 text-navy shrink-0" />
            Published prices, confirmed in writing before we start
          </p>
          <p className="flex items-center gap-2.5 font-semibold text-navy-deep">
            <CheckCircle2 className="w-5 h-5 text-navy shrink-0" />
            Your systems and your data, in your accounts, even when we manage them
          </p>
        </div>
      </section>

      {/* Who I help */}
      <section className="bg-mist border-y border-line">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-20">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-navy">
            Who I help
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-navy-ink mt-3">
            Sound familiar?
          </h2>
          <p className="text-lg text-ink-soft leading-relaxed mt-4 max-w-2xl">
            For owners in the trades, home services and other appointment-based businesses across the GTA.
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-10">
            {WHO_I_HELP.map((item) => (
              <div key={item.title} className="bg-paper border border-line rounded-lg p-6 sm:p-7">
                <h3 className="text-lg font-bold text-navy-ink leading-snug">{item.title}</h3>
                <p className="text-ink-soft leading-relaxed mt-3 text-[0.95rem]">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Free assessment */}
      <section className="border-b border-line">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-20">
          <AssessmentBlock />
        </div>
      </section>

      {/* The offer */}
      <section className="border-b border-line">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-20">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-navy">
            What I do
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-navy-ink mt-3 max-w-3xl">
            {OFFER.lead}
          </h2>
          <p className="text-lg text-ink-soft leading-relaxed mt-4 max-w-3xl">{OFFER.rest}</p>
        </div>
      </section>

      {/* Ways to get started */}
      <section id="pricing" className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-20 scroll-mt-20">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-navy">
          Getting started
        </p>
        <h2 className="font-display text-3xl sm:text-4xl font-bold text-navy-ink mt-3">
          Ways to get started
        </h2>
        <p className="text-lg text-ink-soft leading-relaxed mt-4 max-w-2xl">
          You do not start with a transformation. You start with one job that
          is costing you work, or costing you evenings. Three ways in, sized
          to how much you want to hand over, with the prices up front.
        </p>
        <div className="mt-10">
          <TierPricing level={3} />
        </div>
      </section>

      {/* How it works */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-20">
        <h2 className="font-display text-3xl sm:text-4xl font-bold text-navy-ink">
          How it works
        </h2>
        <HowItWorksSteps className="mt-10" />
      </section>

      {/* Track record */}
      <section className="bg-navy-deep text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-20">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/50">
            Credibility
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold mt-3">
            Corporate experience, earned the hard way
          </h2>
          <p className="text-white/70 leading-relaxed mt-4 max-w-3xl">
            I am Chris Briden, based in Vaughan, with twenty years in
            enterprise sales and operations at companies like BlackBerry, Red
            Hat, Docker, Datadog and CloudBees. The advice is practical because it was earned in rooms where the
            numbers were large and the scrutiny was real. Here is the short
            version of the track record behind it.
          </p>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/50 mt-10">
            The background behind the advice
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mt-6">
            {PROOF_STATS.map((stat) => (
              <div key={stat.figure}>
                <p className="font-display text-2xl font-bold text-white leading-tight">
                  {stat.figure}
                </p>
                <p className="text-sm text-white/70 leading-relaxed mt-2">{stat.label}</p>
              </div>
            ))}
          </div>
          <Link
            href="/about"
            className="inline-flex items-center gap-2 text-sm font-semibold text-white mt-10 border-b border-white/40 pb-0.5 hover:border-white transition"
          >
            Read the full story
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-mist border-y border-line">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-20">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-navy">
            Questions
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-navy-ink mt-3">
            Straight answers to fair questions
          </h2>
          <div className="grid md:grid-cols-2 gap-6 mt-10">
            {FAQS.map((item) => (
              <div key={item.q} className="bg-paper border border-line rounded-lg p-6 sm:p-7">
                <h3 className="text-lg font-bold text-navy-ink leading-snug">{item.q}</h3>
                <p className="text-ink-soft leading-relaxed mt-3 text-[0.95rem]">{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-20 text-center">
        <h2 className="font-display text-3xl sm:text-4xl font-bold text-navy-ink">
          Running a business in the GTA, and growth has stalled?
        </h2>
        <p className="text-lg text-ink-soft leading-relaxed mt-4 max-w-2xl mx-auto">
          Tell me what is not working: leads, follow-up, sales, time. Every
          enquiry gets a personal reply, and the first conversation is about
          your business, not a pitch.
        </p>
      </section>

      </main>
      <Footer />
    </div>
  );
}
