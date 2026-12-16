// src/app/page.tsx: Briden Advisory, Consulting for GTA Small Businesses (Home)
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import TierPricing, { HowItWorksSteps, ThirtyDayPromise } from "@/components/TierPricing";
import Image from "next/image";
import DemoSection from "@/components/DemoSection";
import { DEMOS } from "@/lib/demos";
import { CTA_BUTTON_CLASS } from "@/lib/ctaButton";
import { OFFER, OFFER_FAQS } from "@/lib/tiers";
import { PROOF_STATS } from "@/lib/credibility";
import { ArrowRight, CheckCircle2 } from "lucide-react";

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

      {/* Hero (Chris, Dec 9 2026): eyebrow, headline, intro, "Not sure where
          to start?" and the "Book a free assessment" button, left-aligned,
          with Chris's original pill-shaped headshot alone in the right
          column on desktop. "See the prices" is no longer in the hero. On
          mobile the order is eyebrow, headline, pill photo, intro, heading,
          button. DOM order follows mobile; md: placement rebuilds the
          desktop columns. */}
      <section className="border-b border-line">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-2 max-[374px]:pt-1 pb-10 sm:py-16 lg:py-20 grid grid-cols-[1fr_auto] md:grid-cols-[1fr_auto] gap-x-3 md:gap-x-10 lg:gap-x-16 md:gap-y-0 items-start md:items-center">
          <div className="max-w-2xl self-center md:self-start col-start-1 row-start-1 md:col-start-1 md:row-start-1">
            <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.18em] text-navy">
              AI Consulting for Small Businesses · Greater Toronto Area
            </p>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.4rem] font-bold leading-[1.08] text-navy-ink mt-1.5 sm:mt-5 max-[374px]:text-[2.125rem]">
              I help small businesses scale with AI.
            </h1>
          </div>
          <div className="mt-0 md:mt-0 self-center text-center col-start-2 row-start-1 md:col-start-2 md:row-start-1 md:row-span-3 md:self-center">
            {/* Original pill photo, same file and shape as before PR 38,
                a little larger on desktop to balance the column. */}
            <Image
              src="/chris-briden.jpg"
              alt="Chris Briden"
              width={150}
              height={150}
              className="rounded-full border border-line shadow-sm mx-auto object-cover w-[84px] max-[374px]:w-[72px] md:w-[190px] h-auto"
              priority
            />
          </div>
          <p className="max-w-2xl text-[0.9375rem] leading-snug sm:text-lg sm:leading-relaxed mt-2 max-[374px]:mt-1.5 md:mt-6 col-span-2 md:col-span-1 md:col-start-1 md:row-start-2">
            Most small businesses do not lose work on the tools. They lose it
            in the inbox: the enquiry answered two days late, the quote that
            never went out, the follow-up nobody sent. Briden Advisory builds
            you an AI assistant, on the platform that fits your business.
          </p>
          <div className="mt-2 max-[374px]:mt-1.5 md:mt-8 col-span-2 md:col-span-1 md:col-start-1 md:row-start-3">
            <h2 className="font-display text-2xl sm:text-[1.75rem] font-bold leading-tight text-navy-ink">
              Not sure where to start?
            </h2>
            {/* Two doors in one shaded box (Chris, Dec 16 2026): the Leak
                Score first, then the free assessment. Both buttons share
                the quiz button's size and style. The assessment button
                keeps id="hero-assessment-button" because MobileBookBar
                watches it. */}
            <div className="mt-1.5 max-[374px]:mt-1 md:mt-4 border border-line rounded-lg bg-mist px-4 py-2.5 max-[374px]:py-2 sm:px-5 sm:py-5 max-w-2xl">
              <div className="flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-5">
                <div className="min-w-0 sm:flex-1">
                  <h3 className="font-display text-lg sm:text-xl font-bold leading-tight text-navy-ink">Calculate your Leak Score</h3>
                  <p className="text-sm sm:text-[0.9375rem] text-ink-soft leading-snug mt-1">
                    Where is your front office leaking? Six taps, about two minutes: a score out of 15, no email needed.
                  </p>
                </div>
                <Link
                  href="/quiz"
                  id="hero-quiz-button"
                  data-cta="take-quiz"
                  className={`${CTA_BUTTON_CLASS} px-5 py-2.5 text-sm shrink-0 w-full sm:w-60`}
                >
                  Take the two minute quiz
                  <ArrowRight className="w-4 h-4 shrink-0 text-rust transition group-hover:translate-x-0.5" />
                </Link>
              </div>
              <div className="border-t border-line my-2 max-[374px]:my-1.5 sm:my-5" aria-hidden="true" />
              <div className="flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-5">
                <div className="min-w-0 sm:flex-1">
                  <h3 className="font-display text-lg sm:text-xl font-bold leading-tight text-navy-ink">Schedule an Assessment</h3>
                  <p className="text-sm sm:text-[0.9375rem] text-ink-soft leading-snug mt-1">
                    A 30-minute discovery session where we map out where AI can have the largest impact on your business.
                  </p>
                </div>
                <Link
                  id="hero-assessment-button"
                  href="/contact"
                  data-cta="book-free-assessment"
                  className={`${CTA_BUTTON_CLASS} px-5 py-2.5 text-sm shrink-0 w-full sm:w-60`}
                >
                  Book a free assessment
                  <ArrowRight className="w-4 h-4 shrink-0 text-rust transition group-hover:translate-x-0.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust strip */}
      <section className="border-b border-line">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 grid sm:grid-cols-3 gap-4">
          <p className="flex items-center gap-2.5 font-semibold text-navy-deep">
            <CheckCircle2 className="w-5 h-5 text-navy shrink-0" />
            You approve what matters, it does&nbsp;the&nbsp;rest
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
        <ThirtyDayPromise className="mt-8 max-w-3xl" />
      </section>

      {/* How it works */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-20">
        <h2 className="font-display text-3xl sm:text-4xl font-bold text-navy-ink">
          How it works
        </h2>
        <HowItWorksSteps className="mt-10" />
      </section>

      {/* Demo 1: scripted click-through, with a "Book a free
          assessment" button under it. */}
      <section className="bg-mist border-y border-line">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-20">
          <DemoSection demo={DEMOS["fix-a-leak"]} />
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
