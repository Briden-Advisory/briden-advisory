import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ArrowRight, CheckCircle2 } from "lucide-react";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Consulting services for GTA small businesses: practical AI for operations and lead generation, go-to-market and pipeline building, sales process and coaching, and business strategy for growth and new markets.",
  alternates: { canonical: "https://bridenadvisory.com/services" },
};

const PRACTICES = [
  {
    id: "ai",
    title: "AI for Operations and Growth",
    intro:
      "AI is only useful if it saves time or makes money. I help owners find the few places where it does both, set it up properly, and train the team to use it. This is not theory: I run my own sales operation on AI tooling every day, and I have sold AI governance into large enterprises, so I know where the real value sits and where the hype is.",
    deliverables: [
      "A practical AI plan for your business: where AI saves time, where it makes money, and what to ignore",
      "Automated appointment booking and follow-up, so enquiries never sit unanswered overnight",
      "Lead generation support: research, outreach preparation and follow-up that keep your pipeline moving",
      "AI-assisted workflows for quoting, proposals, inbox and admin that give staff hours back each week",
      "RFP and proposal support for businesses that sell to government: using AI to research, draft and organize proposal responses faster, while keeping the detail procurement teams score on",
      "Tool selection and setup matched to a small business budget and the systems you already use",
      "Staff training, so the tools actually get used after the setup is done",
    ],
  },
  {
    id: "go-to-market",
    title: "Go-to-Market and Lead Generation",
    intro:
      "Most small businesses grow on referrals until referrals stop being enough. I build the next engine: a clear offer, a visible presence in your market, and a pipeline you can plan around. No enterprise budget and no marketing department required.",
    deliverables: [
      "Offer and positioning work: what you sell, to whom, and why they should choose you over the alternatives",
      "A market presence plan for the GTA: the channels worth your time, and the ones to skip",
      "Lead generation campaigns a small business can actually run and sustain, week after week",
      "Fixing a stalled pipeline: finding where enquiries leak away and rebuilding the flow",
      "Partner and referral ecosystems: other businesses that send you customers, set up deliberately",
      "Selling to the public sector: how government procurement works, how RFPs are evaluated, and how to build public sector work into your pipeline if your customers include government",
    ],
  },
  {
    id: "sales",
    title: "Sales",
    intro:
      "If every deal depends on the owner, the business has a ceiling. I build a sales process your team can run, and coach the people running it. The background is twenty years of enterprise selling. The delivery is plain language and practical steps sized for your business.",
    deliverables: [
      "A documented sales process, from first enquiry to closed deal, that does not live only in your head",
      "Hiring and coaching a first salesperson or a small team: what to look for, how to ramp them, how to manage them",
      "Deal reviews and simple forecast habits, so you know what is actually closing this month",
      "Quoting and follow-up routines that stop good enquiries from going cold",
      "Pricing and value conversations: helping your team sell on outcomes instead of discounting",
    ],
  },
  {
    id: "procurement",
    title: "Technology Procurement and Advisory",
    intro:
      "Every business buys technology: cloud services, software subscriptions, hardware, managed services. The people selling it negotiate deals like yours every week; most buyers do it once every few years. I have sat on the selling side of these deals for more than twenty years, at software companies, resellers and systems integrators. Now I sit on your side of the table.",
    deliverables: [
      "Vendor negotiation and renewals: contracts with major technology vendors such as AWS, Microsoft, Google, Cisco and Dell, reviewed and negotiated by someone who knows how the selling side prices and structures deals",
      "Hardware purchases and managed services renewals, negotiated properly instead of rolling over at the first price quoted",
      "Technology selection for a transformation or a new product launch: which platforms and products actually fit your team, your budget and your plans",
      "Partner advisory: researching and assessing systems integrators, including boutique firms, open source technologies and SaaS providers, before you commit to one",
      "Specialists from my network brought in where a project needs depth, working alongside your own team rather than replacing it",
    ],
  },
  {
    id: "strategy",
    title: "Business Strategy",
    intro:
      "Growth decisions made with evidence: which market, which customers, which hires, in what order. I have run a country as a sales region and built the partner ecosystems around it; the same thinking applies at small business scale, where every bet matters more.",
    deliverables: [
      "Growth planning: where the next stage of revenue comes from, and what it will take to get it",
      "Entering a new market or service area, sequenced so the business does not spread itself thin",
      "Team building: which roles to hire, in what order, as the business grows",
      "Partner and channel ecosystems that extend your reach without adding headcount",
      "An honest outside read on the plan you already have, before you spend money on it",
    ],
  },
];

const DIGITAL_ARM = {
  eyebrow: "Featured offering: built with you, owned by you",
  title: "The Digital Arm: a front office that runs while you work",
  intro:
    "Some owners do not need more advice. They need hours back. If you run an appointment-based business on your own or with a small crew, your day is the work itself: on site, on the tools, with customers. While you are working, the phone rings, and every call that lands in voicemail is a job that may go to whoever answers first. The Digital Arm is the technology we build together to take that digital side off your plate: set up in your accounts, on tools you own, so the work only you can do gets your full attention. It is yours, not a platform you rent from me.",
  example:
    "Picture a plumber out on jobs from morning to evening. While they are under a sink, their calls are answered and triaged, new appointments land in the calendar, invoices go out, and yesterday's enquiries get followed up. The same setup serves any owner-operator whose customers book appointments: trades, home services, clinics, studios and more.",
  bullets: [
    "An AI voice assistant connected to your main business number, answering the calls you cannot get to: after hours, overflow, and while you are on a job. It introduces itself honestly as an assistant, books real appointments, and passes emergencies straight to a human.",
    "Automated appointment setting and online booking, including building a website with booking built in if your business needs one",
    "Lead qualification built into the routine: enquiries checked and prioritized, so your time goes to the work most likely to pay",
    "Sales calls taken on behalf of your business where that helps, until your own routine can carry them",
    "Invoicing and customer follow-ups handled as routine, instead of piling up for evenings and weekends",
    "Built in your accounts, on tools in your name, with training for you and your crew, so you can run it yourself day to day",
    "Guardrails we set together: it never quotes a price it was not given, and it never promises what your business cannot deliver.",
  ],
  closing:
    "We build it around how your business already runs, and I train you and your crew to run it, so it keeps working in your accounts whether we stay in touch or not. And if you would rather I run it for you, I can; that is an option, never a lock-in. You keep doing the work your customers pay for. Your digital arm handles the rest.",
};

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-paper text-ink">
      <Navbar />

      {/* Header */}
      <section className="border-b border-line">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-20">
          <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.18em] text-navy">
            Services
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-bold leading-[1.1] text-navy-ink mt-4 max-w-3xl">
            Practical help for the problems that stall growing businesses.
          </h1>
          <p className="text-lg text-ink-soft leading-relaxed mt-6 max-w-2xl">
            Five areas of help for trades, home services, small retail
            and other appointment-based businesses in the Greater
            Toronto Area. Engagements are advisory, one job at a time or ongoing
            support, and every one is scoped around a result you can see.
          </p>
          <div className="flex flex-wrap gap-2 mt-8">
            {PRACTICES.map((practice) => (
              <a
                key={practice.id}
                href={`#${practice.id}`}
                className="px-4 py-2 rounded-full border border-line text-sm font-semibold text-navy-deep hover:bg-mist transition"
              >
                {practice.title}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Where most businesses start */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-16">
        <h2 className="font-display text-3xl sm:text-4xl font-bold text-navy-ink">
          Where most businesses start
        </h2>
        <p className="text-lg text-ink-soft leading-relaxed mt-4 max-w-3xl">
          Most owners do not need everything at once. They need one painful job fixed properly, then the next. This is the order that usually works:
        </p>
        <div className="grid md:grid-cols-3 gap-6 mt-10">
          <div className="border-t-2 border-navy pt-5">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-navy">Step 1</p>
            <h3 className="font-display text-xl font-bold text-navy-ink mt-2">Missed-call text-back</h3>
            <p className="text-ink-soft leading-relaxed mt-2.5">
              Every call you miss gets an instant text back, so the job does not quietly go to the next company on the list. Simple, cheap, and it works from day one. For many businesses this is the right first fix, before any AI at all.
            </p>
          </div>
          <div className="border-t-2 border-navy pt-5">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-navy">Step 2</p>
            <h3 className="font-display text-xl font-bold text-navy-ink mt-2">After-hours and overflow answering</h3>
            <p className="text-ink-soft leading-relaxed mt-2.5">
              When you cannot get to the phone, evenings, weekends, or mid-job, calls are answered, real appointments are booked into your calendar, and emergencies are passed straight to a human. This is the Digital Arm, below.
            </p>
          </div>
          <div className="border-t-2 border-navy pt-5">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-navy">Step 3</p>
            <h3 className="font-display text-xl font-bold text-navy-ink mt-2">Quote follow-up and invoicing routines</h3>
            <p className="text-ink-soft leading-relaxed mt-2.5">
              The quotes you already sent get followed up politely and persistently, and invoices go out on time instead of Sunday night. Evenings start coming back.
            </p>
          </div>
        </div>
        <p className="text-ink-soft leading-relaxed mt-10 max-w-3xl">
          One job at a time, each with a finish line. When the first one proves itself, we talk about the second.
        </p>
      </section>

      {/* Digital Arm */}
      <section id="digital-arm" className="max-w-6xl mx-auto px-4 sm:px-6 pb-14 sm:pb-16 scroll-mt-24">
        <div className="bg-navy-ink text-white rounded-lg p-6 sm:p-10">
          <div className="flex items-center gap-5">
            <Image
              src="/digital-arm-icon.webp"
              alt="The Digital Arm"
              width={72}
              height={72}
              className="rounded-md shrink-0"
            />
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/50">
                {DIGITAL_ARM.eyebrow}
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold mt-3">
                {DIGITAL_ARM.title}
              </h2>
            </div>
          </div>
          <p className="text-white/75 leading-relaxed mt-4 max-w-3xl">
            {DIGITAL_ARM.intro}
          </p>
          <p className="text-white/75 leading-relaxed mt-4 max-w-3xl">
            {DIGITAL_ARM.example}
          </p>
          <ul className="mt-7 grid sm:grid-cols-2 gap-x-10 gap-y-3.5">
            {DIGITAL_ARM.bullets.map((item) => (
              <li key={item} className="flex gap-3 leading-relaxed text-white/85">
                <CheckCircle2 className="w-5 h-5 text-white/50 shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <p className="text-white/75 leading-relaxed mt-7 max-w-3xl">
            {DIGITAL_ARM.closing}
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-md bg-white text-navy-deep font-semibold hover:bg-mist transition mt-8"
          >
            Talk about the Digital Arm
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* Practices */}
      {PRACTICES.map((practice, index) => (
        <section
          key={practice.id}
          id={practice.id}
          className={
            index % 2 === 1
              ? "bg-mist border-y border-line scroll-mt-24"
              : "scroll-mt-24"
          }
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-16">
            <div className="grid lg:grid-cols-[1fr_1.2fr] gap-10">
              <div>
                <h2 className="font-display text-3xl sm:text-4xl font-bold text-navy-ink">
                  {practice.title}
                </h2>
                <p className="text-ink-soft leading-relaxed mt-4">{practice.intro}</p>
              </div>
              <div>
                <h3 className="text-sm font-semibold uppercase tracking-wider text-navy">
                  What you get
                </h3>
                <ul className="mt-4 space-y-3.5">
                  {practice.deliverables.map((item) => (
                    <li key={item} className="flex gap-3 leading-relaxed text-ink">
                      <CheckCircle2 className="w-5 h-5 text-navy shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>
      ))}

      {/* Straight answers */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-16">
        <h2 className="font-display text-3xl font-bold text-navy-ink">
          Straight answers
        </h2>
        <div className="grid sm:grid-cols-2 gap-6 mt-8">
          <div className="border border-line rounded-lg p-6">
            <p className="text-ink-soft leading-relaxed">
              <span className="font-semibold text-navy-deep">No surprises on price.</span>{" "}
              There is no published price list, because no two businesses need the same thing. We talk first, and the proposal is built around what your business actually needs. Every engagement is then scoped and quoted as a fixed price in writing before work starts, so you always know what you are paying for.
            </p>
          </div>
          <div className="border border-line rounded-lg p-6">
            <p className="text-ink-soft leading-relaxed">
              <span className="font-semibold text-navy-deep">One job first.</span>{" "}
              We start with a single job with a finish line, prove it, and only then talk about more.
            </p>
          </div>
          <div className="border border-line rounded-lg p-6">
            <p className="text-ink-soft leading-relaxed">
              <span className="font-semibold text-navy-deep">Yours, in your accounts.</span>{" "}
              Systems are set up in your accounts with your data. If we ever stop working together, everything keeps running and stays with you.
            </p>
          </div>
          <div className="border border-line rounded-lg p-6">
            <p className="text-ink-soft leading-relaxed">
              <span className="font-semibold text-navy-deep">Honest fit.</span>{" "}
              Sometimes the right first fix is not AI at all. If a simple text-back or a settings change solves your problem, I will tell you that instead of selling you a build.
            </p>
          </div>
        </div>
      </section>

      {/* Engagement models */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-16">
        <h2 className="font-display text-3xl font-bold text-navy-ink">
          How we would work together
        </h2>
        <div className="grid md:grid-cols-3 gap-6 mt-8">
          <div className="border border-line rounded-lg p-6">
            <h3 className="font-display text-xl font-bold text-navy-ink">Advisory</h3>
            <p className="text-ink-soft leading-relaxed mt-2.5">
              Ongoing counsel for owners: a regular working session on your
              pipeline, your team and your next moves, with direct access
              between sessions when a decision cannot wait.
            </p>
          </div>
          <div className="border border-line rounded-lg p-6">
            <h3 className="font-display text-xl font-bold text-navy-ink">One Job, Done Right</h3>
            <p className="text-ink-soft leading-relaxed mt-2.5">
              A fixed scope with a fixed outcome: an AI booking and follow-up
              setup, a lead generation launch, a documented sales process or a
              market entry plan, delivered and handed over to your team.
            </p>
          </div>
          <div className="border border-line rounded-lg p-6">
            <h3 className="font-display text-xl font-bold text-navy-ink">Fractional and ongoing</h3>
            <p className="text-ink-soft leading-relaxed mt-2.5">
              Embedded support for a set number of days each week or month: I
              run the pipeline meeting, coach your salesperson or team, and
              keep the systems we built working and improving.
            </p>
          </div>
        </div>
        <div className="mt-12 bg-mist border border-line rounded-lg p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
          <div>
            <h3 className="font-display text-2xl font-bold text-navy-ink">
              Not sure which shape fits?
            </h3>
            <p className="text-ink-soft leading-relaxed mt-2 max-w-xl">
              Describe the situation in a few lines. I will reply with an
              honest read on whether I can help, and how.
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-md bg-navy-deep text-white font-semibold hover:bg-navy transition shrink-0"
          >
            Start a conversation
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
