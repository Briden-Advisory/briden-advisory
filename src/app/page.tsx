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

const STARTER_NAMES = [
  "Missed-call text-back",
  "After-hours phone answering",
  "Booking without the phone tag",
  "Quotes and invoices, done faster",
  "Follow-up for quotes that went quiet",
  "Bring back past customers",
  "Straight advice on which AI tools fit",
  "Get your team actually using it",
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
    desc: "A free working session. We trace one job from the first call to the final invoice and find where time and work leak out.",
  },
  {
    step: "Step 2",
    title: "You get one first job, with a finish line",
    desc: "One named job to fix first, a fixed price in writing, and a clear picture of what done looks like. Not a twelve-month contract.",
  },
  {
    step: "Step 3",
    title: "I build it, and I stay reachable",
    desc: "I set it up in your accounts, train you and your crew, and stay the person you call when something needs adjusting.",
  },
];

const ENGAGEMENTS = [
  {
    title: "Advisory",
    desc: "Ongoing counsel for owners and leaders: a senior sounding board for the decisions that decide the quarter, with direct access when something cannot wait for the next meeting.",
  },
  {
    title: "Fix a Leak",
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

      {/* Ways to get started */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-20">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-navy">
          Getting started
        </p>
        <h2 className="font-display text-3xl sm:text-4xl font-bold text-navy-ink mt-3">
          Ways to get started
        </h2>
        <p className="text-lg text-ink-soft leading-relaxed mt-4 max-w-2xl">
          You do not start with a transformation. You start with one job that
          is costing you work, or costing you evenings. Three ways in, sized
          to how much you want to hand over.
        </p>
        <div className="grid md:grid-cols-3 gap-6 mt-10 items-start">
          {/* Fix a Leak */}
          <div className="bg-navy-deep text-white rounded-lg p-6 sm:p-8">
            <Image
              src="/fix-a-leak-icon.webp"
              alt="Fix a Leak"
              width={72}
              height={72}
              className="rounded-md"
            />
            <h3 className="font-display text-2xl font-bold mt-5">Fix a Leak</h3>
            <p className="text-white/75 leading-relaxed mt-3">
              A one-and-done job: one scoped fix for a problem that is
              already costing you work, or costing you evenings.
            </p>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/50 mt-6">
              First jobs owners pick
            </p>
            <ul className="mt-3 space-y-2">
              {STARTER_NAMES.map((name) => (
                <li key={name} className="flex items-start gap-2.5 text-white/85 leading-snug">
                  <CheckCircle2 className="w-4 h-4 mt-0.5 shrink-0 text-white/50" />
                  {name}
                </li>
              ))}
            </ul>
            <Link
              href="/services"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-white border-b border-white/40 pb-0.5 hover:border-white transition mt-6"
            >
              See the details
              <ArrowRight className="w-4 h-4" />
            </Link>
            <div className="border-t border-white/15 mt-7 pt-6">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/50">
                How it works
              </p>
              <div className="space-y-5 mt-4">
                {HOW_IT_WORKS.map((item) => (
                  <div key={item.title}>
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/50">{item.step}</p>
                    <h4 className="font-display text-lg font-bold mt-1">{item.title}</h4>
                    <p className="text-white/75 leading-relaxed mt-1.5 text-[0.95rem]">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* The Digital Arm */}
          <div className="bg-navy-deep text-white rounded-lg p-6 sm:p-8">
            <Image
              src="/digital-arm-icon.webp"
              alt="The Digital Arm"
              width={72}
              height={72}
              className="rounded-md"
            />
            <h3 className="font-display text-2xl font-bold mt-5">The Digital Arm</h3>
            <p className="text-white/75 leading-relaxed mt-3">
              All of it, working together: every Fix a Leak job combined
              into one front office. The calls answered, the bookings made,
              the quotes followed up and the invoices sent, while you do the
              work only you can do. We build it together, in your accounts,
              on tools you own, and I train you to run it yourself. If you
              would rather I run it for you, I can; that is an option, never
              a lock-in.
            </p>
            <Link
              href="/services#digital-arm"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-white border-b border-white/40 pb-0.5 hover:border-white transition mt-6"
            >
              See how the Digital Arm works
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* One Front Door */}
          <div className="bg-navy-deep text-white rounded-lg p-6 sm:p-8">
            <Image
              src="/one-front-door-icon.webp"
              alt="One Front Door"
              width={72}
              height={72}
              className="rounded-md"
            />
            <h3 className="font-display text-2xl font-bold mt-5">One Front Door</h3>
            <p className="font-display text-lg font-bold mt-3">A bigger project?</p>
            <p className="text-white/75 leading-relaxed mt-2">
              A deeper project, a new system across the whole business, work
              that needs developers or other specialists I do not keep
              in-house. I scope the whole project, choose the third-party
              companies from my partner network, manage them day to day, and
              handle the vendor side, including software purchasing and
              licences. They do their parts; I answer for the whole. You
              explain it once, to one person, and you call that same person
              when anything needs attention.
            </p>
            <Link
              href="/services#procurement"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-white border-b border-white/40 pb-0.5 hover:border-white transition mt-6"
            >
              See Technology Procurement and Advisory
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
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
