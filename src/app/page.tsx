// src/app/page.tsx: Briden Advisory, Consulting for GTA Small Businesses (Home)
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ArrowRight, CheckCircle2 } from "lucide-react";

const PROOF_STATS = [
  {
    figure: "15+ years",
    label: "In enterprise sales and sales leadership at BlackBerry, Red Hat, New Relic, Datadog, CloudBees and Docker",
  },
  {
    figure: "$4M region",
    label: "Ran Canada as a sales region at CloudBees, growing the business 25% year over year",
  },
  {
    figure: "Every size of business",
    label: "From Canada's largest banks and public sector organizations to owner-led companies: revenue growth, streamlined operations, digital transformation",
  },
  {
    figure: "Now in the GTA",
    label: "Bringing that playbook to small businesses across the Greater Toronto Area",
  },
];

const PRACTICES = [
  {
    title: "AI for Operations and Growth",
    href: "/services#ai",
    desc: "Practical AI that earns its keep: lead follow-up that never sits overnight, appointment booking that runs itself, and workflows that give your staff their time back. It includes the Digital Arm, a done-for-you front office for owner-operators: calls answered, appointments booked and leads qualified while you are out doing the work.",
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
    desc: "Buying technology without overpaying for it: negotiating and renewing vendor, hardware and managed services contracts, and choosing the right technology and partners for a transformation or launch. Fifteen years on the selling side, now working for the buyer.",
  },
  {
    title: "Business Strategy",
    href: "/services#strategy",
    desc: "Growth planning, entering new markets and building the team and partner network to support it, decided with evidence instead of guesswork.",
  },
];

const WHO_I_HELP = [
  {
    title: "Owner-led businesses where you are the sales team",
    desc: "Every deal runs through you, and that puts a ceiling on growth. I build a process and a pipeline that keep working when you are on site, on the tools or with your family.",
  },
  {
    title: "Growing businesses with a stalled pipeline",
    desc: "Referrals and word of mouth carried you this far, and they have levelled off. The next stage needs a repeatable way to generate leads, and that is a buildable thing.",
  },
  {
    title: "Businesses losing hours to manual work",
    desc: "Follow-up, booking, quoting and admin eat the week. Practical AI and simple systems can take the repetitive work off your staff, without an enterprise budget or an IT department.",
  },
  {
    title: "Owner-operators whose phone rings while they work",
    desc: "You spend the day on appointments, doing the work customers pay for, while calls go to voicemail and booking, invoicing and follow-up pile up for the evening. The Digital Arm takes that front office off your plate: an AI voice assistant on your main number, appointments booked, leads qualified, follow-ups sent.",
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

const TRACK_RECORD = [
  "Ran Canada as a sales region at CloudBees: a roughly $4M enterprise business growing 25% year over year, with a locally hired and coached sales team",
  "Recruited and onboarded the Canadian channel, cloud and systems integrator partners behind that growth",
  "Led DevOps modernization programs at Canada's largest banks and enterprises",
  "Grew a Red Hat territory year after year, closing the largest new-logo deal of FY14 ($800K, a major insurer) and the largest professional services deal of FY16 ($1M, financial services)",
  "Repeatedly recognized as one of the top sellers on the Red Hat team across multiple years",
  "Worked with public sector clients at Datadog, where buying runs through formal RFP responses and procurement rules",
  "Promoted to senior enterprise account executive within six months at New Relic, across a portfolio of 15 enterprise accounts",
  "Named Channel Rep of the Quarter twice at BlackBerry and closed the largest net-new services contract of 2009",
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
            <p className="text-lg text-ink-soft leading-relaxed mt-6">
              I am Chris Briden, a Vaughan-based consultant. I spent fifteen
              years in enterprise sales and operations at companies like Red
              Hat, CloudBees and Docker, and now I bring that corporate
              playbook to small businesses across the GTA. I use AI to
              operationalize the work that eats an owner's week: rev ops,
              finance, quoting, invoicing, sales and lead generation, so a
              business doing too much by hand can scale without hiring a
              back office.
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

      {/* Credibility strip */}
      <section className="bg-mist border-b border-line">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-navy">
            The background behind the advice
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mt-6">
            {PROOF_STATS.map((stat) => (
              <div key={stat.figure}>
                <p className="font-display text-2xl font-bold text-navy-ink leading-tight">
                  {stat.figure}
                </p>
                <p className="text-sm text-ink-soft leading-relaxed mt-2">{stat.label}</p>
              </div>
            ))}
          </div>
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

      {/* Who I help */}
      <section className="bg-mist border-y border-line">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-20">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-navy">
            Who I help
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-navy-ink mt-3">
            Sound familiar?
          </h2>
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
          <ul className="mt-10 space-y-4 max-w-3xl">
            {TRACK_RECORD.map((item) => (
              <li key={item} className="flex gap-3 text-white/80 leading-relaxed">
                <CheckCircle2 className="w-5 h-5 text-white/50 shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <Link
            href="/about"
            className="inline-flex items-center gap-2 text-sm font-semibold text-white mt-10 border-b border-white/40 pb-0.5 hover:border-white transition"
          >
            Read the full story
            <ArrowRight className="w-4 h-4" />
          </Link>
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
