import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ArrowRight, CheckCircle2 } from "lucide-react";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Services from Briden Advisory, AI consulting for small businesses in the GTA: Fix a Leak single scoped jobs, the Digital Arm front office built in your accounts, and One Front Door bigger projects with specialists brought in and managed for you.",
  alternates: { canonical: "https://bridenadvisory.com/services" },
};

const TIERS = [
  { id: "fix-a-leak", label: "Fix a Leak" },
  { id: "digital-arm", label: "The Digital Arm" },
  { id: "procurement", label: "One Front Door" },
];

const FIXES = [
  {
    title: "Missed-call text-back",
    desc: "You are on a job, the phone rings out, and the caller moves on to the next company on the list. With text-back set up, that caller gets a text within seconds, in words you approve, and the conversation stays with you instead of your competitor.",
    done: "Done when every missed call gets a reply while you are still on the tools.",
  },
  {
    title: "After-hours phone answering",
    desc: "A voice assistant answers the calls you cannot get to: evenings, weekends and mid-job. It says up front that it is an assistant, books real appointments into your calendar, and passes anything urgent straight to a person. It never quotes a price it was not given.",
    done: "Done when after-hours calls end in bookings, not voicemail.",
  },
  {
    title: "Booking without the phone tag",
    desc: "Customers pick a real time online instead of trading calls and messages, and reminders go out on their own before the visit. Fewer no-shows, fewer scheduling calls, and a calendar you can trust.",
    done: "Done when bookings and reminders happen without you touching them.",
  },
  {
    title: "Quotes and invoices, done faster",
    desc: "Templates built around how you actually price work, so a quote goes out the same day instead of after dinner, and the invoice follows the moment the job is done. The Sunday-night paperwork session is the thing being fixed.",
    done: "Done when quotes and invoices take minutes, not evenings.",
  },
  {
    title: "Follow-up for quotes that went quiet",
    desc: "Most quotes do not get a no. They get silence, and following up feels pushy, so they sit. A short follow-up routine, in wording you approve first, checks in politely until there is an answer, so the work you already quoted has a fair chance to close.",
    done: "Done when every quote gets followed up without you chasing it.",
  },
  {
    title: "Bring back past customers",
    desc: "The easiest work to win is from people who already trust you. A reach-out to past customers, plus a review request after every finished job, brings in repeat work and the ratings that help the next customer pick you.",
    done: "Done when past customers hear from you again, and every finished job asks for a review.",
  },
  {
    title: "Straight advice on which AI tools fit",
    desc: "Every vendor says their tool is the one. Before you buy or build anything, we look at how your business actually runs and sort what would earn its keep from what would sit unused: AI where it helps, plain tools where they serve better. You get a short list and the reasoning, in plain language.",
    done: "Done when you know exactly what to buy, what to skip, and why.",
  },
  {
    title: "Get your team actually using it",
    desc: "Tools do not help if your people route around them. Hands-on training with your customer-facing team, on their real work, so the new way becomes the normal way: answering, booking, quoting and follow-up, done the same way every time.",
    done: "Done when your team uses the tools confidently, without you standing over them.",
  },
];

const DIGITAL_ARM = {
  eyebrow: "Tier 2 of 3: built with you, owned by you",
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

const WORKSTREAMS = [
  {
    id: "ai",
    title: "AI for operations and growth",
    desc: "Finding the few places where AI actually saves time or makes money across the whole business, then setting it up properly: automated booking and follow-up, lead generation support, AI-assisted quoting, proposals, inbox and admin, and RFP support if you sell to government. I run my own operation on this tooling every day, so the recommendations are tested, not theoretical.",
  },
  {
    id: "go-to-market",
    title: "Go-to-market and lead generation",
    desc: "When referrals stop being enough, a bigger project builds the next engine: a clear offer, a visible presence in the markets worth your time, partner and referral relationships set up deliberately, and a pipeline you can plan around. If your customers include government, it also covers how public sector procurement works and how RFPs are evaluated and won.",
  },
  {
    id: "sales",
    title: "Sales",
    desc: "If every deal depends on the owner, the business has a ceiling. A sales workstream documents the process from first enquiry to closed deal, builds quoting and follow-up routines that stop good enquiries going cold, and covers hiring and coaching a first salesperson or a small team, with simple forecast habits so you know what is actually closing.",
  },
  {
    id: "procurement-detail",
    title: "Technology procurement and advisory",
    desc: "Every business buys technology: cloud services, software subscriptions, hardware, managed services. The people selling it negotiate deals like yours every week; most buyers do it once every few years. I sat on the selling side of these deals for more than twenty years, with vendors such as AWS, Microsoft, Google, Cisco and Dell. Now I sit on your side of the table: reviewing and negotiating contracts and renewals, and advising on technology and partner selection for a transformation or a new product launch.",
  },
  {
    id: "strategy",
    title: "Business strategy",
    desc: "Growth decisions made with evidence: which market, which customers, which hires, in what order. A strategy workstream covers growth planning, entering a new market or service area without spreading the business thin, the order to build your team in, and an honest outside read on the plan you already have, before you spend money on it.",
  },
];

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
            Three ways to work together, sized to the job: one scoped fix,
            a front office that runs while you work, or a bigger project
            with one person accountable for the whole. All of it is for
            trades, home services, small retail and other appointment-based
            businesses in the Greater Toronto Area, and every engagement is
            scoped around a result you can see.
          </p>
          <div className="flex flex-wrap gap-2 mt-8">
            {TIERS.map((tier) => (
              <a
                key={tier.id}
                href={`#${tier.id}`}
                className="px-4 py-2 rounded-full border border-line text-sm font-semibold text-navy-deep hover:bg-mist transition"
              >
                {tier.label}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Tier 1: Fix a Leak */}
      <section id="fix-a-leak" className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-16 scroll-mt-24">
        <div className="flex items-center gap-5">
          <Image
            src="/fix-a-leak-icon.webp"
            alt="Fix a Leak"
            width={72}
            height={72}
            className="rounded-md shrink-0"
          />
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-navy">
              Tier 1 of 3: one job, done properly
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-navy-ink mt-2">
              Fix a Leak
            </h2>
          </div>
        </div>
        <p className="text-lg text-ink-soft leading-relaxed mt-6 max-w-3xl">
          Most owners do not need everything at once. They need one painful
          job fixed properly, then the next. A Fix a Leak job is one scoped
          fix, at a fixed price agreed in writing before we start, with a
          finish line you can check. These are the first jobs owners usually
          pick:
        </p>
        <div className="grid sm:grid-cols-2 gap-6 mt-10">
          {FIXES.map((job) => (
            <div key={job.title} className="border border-line rounded-lg p-6">
              <h3 className="font-display text-xl font-bold text-navy-ink">{job.title}</h3>
              <p className="text-ink-soft leading-relaxed mt-2.5">{job.desc}</p>
              <p className="text-sm font-semibold text-navy-deep mt-4">{job.done}</p>
            </div>
          ))}
        </div>
        <p className="text-ink-soft leading-relaxed mt-10 max-w-3xl">
          One job at a time, each with a finish line. When the first one
          proves itself, we talk about the second.
        </p>
      </section>

      {/* Tier 2: Digital Arm */}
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

      {/* Tier 3: One Front Door */}
      <section id="procurement" className="bg-mist border-y border-line scroll-mt-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-16">
          <div className="flex items-center gap-5">
            <Image
              src="/one-front-door-icon.webp"
              alt="One Front Door"
              width={72}
              height={72}
              className="rounded-md shrink-0"
            />
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-navy">
                Tier 3 of 3: bigger projects
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-navy-ink mt-2">
                One Front Door
              </h2>
            </div>
          </div>
          <p className="text-lg text-ink-soft leading-relaxed mt-6 max-w-3xl">
            Some jobs are bigger than one fix: a new system across the whole
            business, a market you want to enter properly, a contract
            renewal that sets your costs for the next three years. For
            those, you do not need a row of vendors to manage. You need one
            front door.
          </p>
          <p className="text-ink-soft leading-relaxed mt-4 max-w-3xl">
            I scope the whole project, choose the third-party specialists
            from my partner network, manage them day to day, and handle the
            vendor side, including software purchasing, licences and
            contract negotiation. They do their parts; I answer for the
            whole. You explain it once, to one person, and you call that
            same person when anything needs attention.
          </p>
          <h3 className="font-display text-2xl font-bold text-navy-ink mt-12">
            What a bigger project can cover
          </h3>
          <p className="text-ink-soft leading-relaxed mt-3 max-w-3xl">
            These are the kinds of work a larger project can include. I lead
            each one. Where the project needs hands I do not keep in-house,
            I bring in specialists from my network and manage them as part
            of the same job, so the work below is one project with one
            person accountable, not five separate hires.
          </p>
          <div className="grid sm:grid-cols-2 gap-6 mt-8">
            {WORKSTREAMS.map((stream) => (
              <div
                key={stream.id}
                id={stream.id}
                className="bg-paper border border-line rounded-lg p-6 scroll-mt-24"
              >
                <h4 className="font-display text-xl font-bold text-navy-ink">{stream.title}</h4>
                <p className="text-ink-soft leading-relaxed mt-2.5">{stream.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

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

      {/* Closing CTA */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-14 sm:pb-16">
        <div className="bg-mist border border-line rounded-lg p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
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
