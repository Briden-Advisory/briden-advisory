// src/app/page.tsx: Briden Advisory, Consulting for GTA Small Businesses (Home)
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ArrowRight, CheckCircle2 } from "lucide-react";

const PROOF_STATS = [
  {
    figure: "20+ years",
    label: "Experience in technology and leadership at BlackBerry, Red Hat, New Relic, Datadog, CloudBees and Docker",
  },
  {
    figure: "25% growth, five years running",
    label: "Grew the Canadian business at CloudBees to roughly $4M, at 25% a year for five years.",
  },
  {
    figure: "A tech stack that fits",
    label: "Guiding businesses to the right technology for each job.",
  },
  {
    figure: "Outcomes Delivered",
    label: "Led modernization and digital transformation programs from start-ups to large organizations across Canada.",
  },
];

const PRACTICES = [
  {
    title: "AI for Operations and Growth",
    href: "/services#ai",
    desc: "Practical AI that earns its keep: lead follow-up that never sits overnight, appointment booking that runs itself, and workflows that give your staff their time back. It includes the Digital Arm: a front office we build together, on tools you own, so the calls you cannot get to are answered, appointments are booked and leads are qualified while you are out doing the work, and you can run it yourself.",
  },
  {
    title: "Go-to-Market and Lead Generation",
    href: "/services#go-to-market",
    desc: "A clear offer and a visible presence in your market: building a pipeline from scratch, or fixing one that has stalled, using channels a business your size can actually run.",
  },
  {
    title: "Sales",
    href: "/services#sales",
    desc: "A sales process that does not depend on the owner being in every deal. Hiring and coaching a first salesperson or small team, and the deal discipline that turns quotes into closed business.",
  },
  {
    title: "Technology Procurement and Advisory",
    href: "/services#procurement",
    desc: "Buying technology without overpaying for it: negotiating and renewing vendor, hardware and managed services contracts, and choosing the right technology and partners for a transformation or launch. Twenty years on the selling side, now working for the buyer.",
  },
  {
    title: "Business Strategy",
    href: "/services#strategy",
    desc: "Growth planning, entering new markets and building the team and partner network to support it, decided with evidence instead of guesswork.",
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
    title: "We look at how the work flows now",
    desc: "A short working session, and it is free. We trace one job from the first call to the final invoice and find where time and work leak out. You get a plain-language read on what I would fix first, whether you hire me or not.",
  },
  {
    step: "Step 2",
    title: "You get one first job, with a finish line",
    desc: "Not a transformation programme and not a twelve-month contract. One named job to fix first, a fixed price in writing, and a clear picture of what done looks like. Small enough to prove itself, real enough to matter.",
  },
  {
    step: "Step 3",
    title: "I build it, and I stay reachable",
    desc: "I set it up in your accounts, train you and your crew, and stay the person you call when something needs adjusting. If a system needs babysitting, it was the wrong system, and that is on me to fix.",
  },
];

const ENGAGEMENTS = [
  {
    title: "Advisory",
    desc: "Ongoing counsel for owners and leaders: a senior sounding board for the decisions that decide the quarter, with direct access when something cannot wait for the next meeting.",
  },
  {
    title: "Project-based",
    desc: "A defined piece of work with a clear outcome: an AI booking and follow-up setup, a lead generation launch, a documented sales process, or a plan for a new market.",
  },
  {
    title: "Fractional and ongoing support",
    desc: "Embedded help for a set number of days each week or month: running the pipeline, coaching your salesperson or team, and keeping the new systems working after launch.",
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
    a: "There is no published price list, because no two businesses need the same thing. We talk first: you tell me what is not working, and I build a proposal around what your business actually needs. The price is then fixed in writing before any work begins. No per-minute surprise bills and no vague retainer you cannot explain to your accountant. If the first job does not earn its keep, there is no obligation to do a second one.",
  },
  {
    q: "What happens when it gets something wrong?",
    a: "We set the guardrails together before anything goes live: it never quotes a price it was not given, it never promises what your business cannot deliver, and anything sensitive gets drafted for your approval instead of sent. And when something needs fixing, you call me, not a support queue.",
  },
  {
    q: "Am I locked into a contract?",
    a: "No. We start with one job with a finish line. Ongoing help is there if the first job proves itself, and the systems and your data are yours either way.",
  },
  {
    q: "I am not technical. Is this just more software to babysit?",
    a: "No. Choosing tools that fit a business your size, and setting them up so they run without you, is the work. If a tool needs constant babysitting, it is the wrong tool, and I will say so before you spend money on it.",
  },
];

export default function HomePage() {
  return (
    <div className="min-h-screen bg-paper text-ink">
      <Navbar />

      {/* Hero */}
      <section className="border-b border-line">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-24 grid md:grid-cols-[1fr_auto] gap-10 items-center">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.18em] text-navy">
              Consulting for Small Businesses · Greater Toronto Area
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
                className="rounded-full border border-line shadow-sm mx-auto"
              />
            </div>
            <p className="text-lg text-ink-soft leading-relaxed mt-6">
              I am Chris Briden, a Vaughan-based consultant. I spent twenty
              years in enterprise sales and operations at companies like
              BlackBerry, Red Hat, Docker, Datadog and CloudBees. Now I
              help small businesses across the GTA fix the work that
              happens between the jobs: the calls that go unanswered while
              you are working, the quotes that go quiet, and the invoices
              that wait until Sunday night. Practical AI and the right
              technology, set up properly, take that work off your plate,
              without hiring a back office.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 mt-8">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-md bg-navy-deep text-white font-semibold hover:bg-navy transition"
              >
                Start a conversation
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/services"
                className="inline-flex items-center justify-center px-6 py-3 rounded-md border border-line text-navy-deep font-semibold hover:bg-mist transition"
              >
                See how I can help
              </Link>
            </div>
          </div>
          <div className="hidden md:block text-center">
            <Image
              src="/chris-briden.jpg"
              alt="Chris Briden"
              width={150}
              height={150}
              className="rounded-full border border-line shadow-sm mx-auto"
              priority
            />
            <p className="text-sm font-semibold text-navy-ink mt-4">Chris Briden</p>
            <p className="text-xs text-ink-soft mt-0.5">Vaughan, Ontario · Serving the GTA</p>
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
            A fixed price in writing before we start
          </p>
          <p className="flex items-center gap-2.5 font-semibold text-navy-deep">
            <CheckCircle2 className="w-5 h-5 text-navy shrink-0" />
            Your systems and your data, in your accounts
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

      {/* How it works */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-20">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-navy">
          Getting started
        </p>
        <h2 className="font-display text-3xl sm:text-4xl font-bold text-navy-ink mt-3">
          How it works
        </h2>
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

      {/* Practice areas */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-20">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-navy">
          How I help
        </p>
        <h2 className="font-display text-3xl sm:text-4xl font-bold text-navy-ink mt-3">
          Five ways we can work on your business
        </h2>
        <div className="grid sm:grid-cols-2 gap-6 mt-10">
          {PRACTICES.map((practice) => (
            <Link
              key={practice.title}
              href={practice.href}
              className="group block border border-line rounded-lg p-6 sm:p-8 hover:border-navy hover:shadow-sm transition"
            >
              <h3 className="font-display text-2xl font-bold text-navy-ink group-hover:text-navy transition">
                {practice.title}
              </h3>
              <p className="text-ink-soft leading-relaxed mt-3">{practice.desc}</p>
              <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy mt-5">
                What this covers
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* How engagements work */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-20">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-navy">
          How engagements work
        </p>
        <h2 className="font-display text-3xl sm:text-4xl font-bold text-navy-ink mt-3">
          Three shapes, sized for a small business
        </h2>
        <div className="grid md:grid-cols-3 gap-6 mt-10">
          {ENGAGEMENTS.map((item) => (
            <div key={item.title} className="border-t-2 border-navy pt-5">
              <h3 className="font-display text-xl font-bold text-navy-ink">{item.title}</h3>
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
            The advice is practical because it was earned in rooms where the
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
          Get in touch
          <ArrowRight className="w-4 h-4" />
        </Link>
      </section>

      <Footer />
    </div>
  );
}
