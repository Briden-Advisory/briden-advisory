// src/app/page.tsx: Briden Advisory, Consulting for GTA Small Businesses (Home)
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import TierPricing from "@/components/TierPricing";
import CallFlow from "@/components/CallFlow";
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
    title: "The phone rings while you are on a job",
    desc: "You are under a sink, up a ladder or behind the wheel, and the call goes to voicemail. Most callers do not leave a message. They call the next company on the list. Evenings and weekends are the worst, because that is when homeowners finally have time to call.",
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

const HOW_IT_WORKS = [
  {
    step: "Step 1",
    title: "We start with your challenges",
    desc: "A free working session. We look at how the work flows now, where it is costing you time or jobs, and where you would most like to improve.",
  },
  {
    step: "Step 2",
    title: "We pick the right shape together",
    desc: "One scoped job to fix a specific problem, the Digital Arm to run your front office, or One Front Door to handle your whole front door. You get a proposal built around your business, with the scope and price in writing before anything starts.",
  },
  {
    step: "Step 3",
    title: "I build it, and I stay reachable",
    desc: "I build it in your accounts and show you and your crew how it works. On The Digital Arm and One Front Door, we manage it from there. Either way, I stay the person you call when something needs adjusting.",
  },
];


const FAQS = [
  {
    q: "Will my customers hate dealing with an AI?",
    a: "Some will, if it is done badly: loops, canned answers, no way to reach a person. Done properly, it says up front that it is an assistant, handles the routine, and hands anything urgent or unusual to a human, fast. Most owners start with after-hours and overflow calls, the ones going to voicemail today. An honest assistant beats no answer at all.",
  },
  {
    q: "Do I have to change my phone number or my systems?",
    a: "No. The setup works with your existing number and the tools you already use, and everything is built in your own accounts, so your data stays yours.",
  },
  {
    q: "What will it cost?",
    a: "Prices are published on this page: a Fix a Leak diagnostic is C$500, the Digital Arm is C$1,500 to build then C$650 a month, month to month, or C$585 a month if you commit for 12 months, and One Front Door is C$3,500 to build then C$1,200 a month. We talk first, and the scope and price are confirmed in writing before any work begins. Usage beyond the included credit is billed at cost, with no markup, so the monthly bill stays easy to explain to your accountant. If the first job does not earn its keep, there is no obligation to do a second one.",
  },
  {
    q: "What happens when it gets something wrong?",
    a: "We set the guardrails together before anything goes live: it never quotes a price it was not given, it never promises what your business cannot deliver, and anything sensitive gets drafted for your approval instead of sent. And when something needs fixing, you call me, not a support queue.",
  },
  {
    q: "Am I locked into a contract?",
    a: "Fix a Leak is a single job with a finish line. The Digital Arm is month to month at C$650 a month, or C$585 a month if you commit for 12 months. One Front Door is month to month after the build. The terms for any engagement are set out in writing before you start, and your data stays yours either way.",
  },
  {
    q: "I am not technical. Is this just more software to babysit?",
    a: "No. Choosing tools that fit a business your size, and setting them up so they run without you, is the work. On The Digital Arm and One Front Door, we manage it for you. If a tool needs constant babysitting, it is the wrong tool, and I will say so before you spend money on it.",
  },
];

export const metadata: Metadata = pageMetadata({
  absoluteTitle: "AI Consulting for GTA Small Businesses | Briden Advisory",
  description:
    "AI consulting for GTA small businesses, from Chris Briden in Vaughan: missed calls, booking, follow-up and reviews, handled. Published prices from C$500.",
  path: "/",
});

export default function HomePage() {
  return (
    <div className="min-h-screen bg-paper text-ink">
      <Navbar />
      <main>

      {/* Hero */}
      <section className="border-b border-line">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-24 grid md:grid-cols-[1fr_auto] gap-10 items-center">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.18em] text-navy">
              AI Consulting for Small Businesses · Greater Toronto Area
            </p>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.4rem] font-bold leading-[1.08] text-navy-ink mt-5">
              I help small businesses scale with AI.
            </h1>
            <div className="md:hidden text-center mt-6">
              <Image
                src="/chris-briden.jpg"
                alt="Chris Briden"
                width={150}
                height={150}
                className="rounded-full border border-line shadow-sm mx-auto object-cover"
              />
            </div>
            <p className="text-lg text-ink-soft leading-relaxed mt-6">
              I work with trades, home services and other appointment-based
              businesses across the GTA, setting up the systems that answer
              calls, chase quotes and send invoices, so you are not doing it
              on Sunday night.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 mt-8">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-md bg-navy-deep text-white font-semibold hover:bg-navy transition"
              >
                Book a conversation
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="#pricing"
                className="inline-flex items-center justify-center px-6 py-3 rounded-md border border-line text-navy-deep font-semibold hover:bg-mist transition"
              >
                See the prices
              </Link>
            </div>
            <p className="text-sm text-ink-soft mt-4">
              The first conversation is free, and every enquiry gets a personal reply.
            </p>
          </div>
          <div className="hidden md:block text-center">
            <Image
              src="/chris-briden.jpg"
              alt="Chris Briden"
              width={150}
              height={150}
              className="rounded-full border border-line shadow-sm mx-auto object-cover"
              priority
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

      <CallFlow />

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
        <p className="text-lg text-ink-soft leading-relaxed mt-4 max-w-3xl">
          The same three steps, whichever shape the work takes.
        </p>
        <div className="grid md:grid-cols-3 gap-6 mt-10">
          {HOW_IT_WORKS.map((item) => (
            <div key={item.title} className="border-t-2 border-navy pt-5">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-navy">{item.step}</p>
              <h3 className="font-display text-xl font-bold text-navy-ink mt-2">{item.title}</h3>
              <p className="text-ink-soft leading-relaxed mt-2.5">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Track record */}
      <section className="bg-navy-ink text-white">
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

      {/* CTA */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-20 text-center">
        <h2 className="font-display text-3xl sm:text-4xl font-bold text-navy-ink">
          Running a business in the GTA, and growth has stalled?
        </h2>
        <p className="text-lg text-ink-soft leading-relaxed mt-4 max-w-2xl mx-auto">
          Tell me what is not working: leads, follow-up, sales, time. Every
          enquiry gets a personal reply, and the first conversation is about
          your business, not a pitch.
        </p>
        <Link
          href="/contact"
          className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-md bg-navy-deep text-white font-semibold hover:bg-navy transition mt-8"
        >
          Book a conversation
          <ArrowRight className="w-4 h-4" />
        </Link>
      </section>

      </main>
      <Footer />
    </div>
  );
}
