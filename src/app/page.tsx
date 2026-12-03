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

const STARTERS = [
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

      {/* Ways to get started */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-20">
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
              Fix a Leak
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-navy-ink mt-3">
              Ways to get started
            </h2>
          </div>
        </div>
        <p className="text-lg text-ink-soft leading-relaxed mt-4 max-w-2xl">
          You do not start with a transformation. You start with one job that
          is costing you work, or costing you evenings, fixed properly for a
          fixed price. These are the first jobs owners usually pick. Pick the
          one that sounds like your week.
        </p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-10">
          {STARTERS.map((item) => (
            <div key={item.title} className="border border-line rounded-lg p-6">
              <h3 className="text-lg font-bold text-navy-ink leading-snug">{item.title}</h3>
              <p className="text-ink-soft leading-relaxed mt-3 text-[0.95rem]">{item.desc}</p>
              <p className="text-sm font-semibold text-navy-deep leading-relaxed mt-4">{item.done}</p>
            </div>
          ))}
        </div>

        {/* Digital Arm */}
        <div className="bg-navy-ink text-white rounded-lg p-6 sm:p-10 mt-10">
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
                Or all of it, working together
              </p>
              <h3 className="font-display text-2xl sm:text-3xl font-bold mt-3">
                The Digital Arm
              </h3>
            </div>
          </div>
          <p className="text-white/75 leading-relaxed mt-4 max-w-3xl">
            Each job above fixes one leak. The Digital Arm is all of them
            combined into one front office: the calls answered, the bookings
            made, the quotes followed up and the invoices sent, while you do
            the work only you can do. We build it together, in your accounts,
            on tools you own, and I train you to run it yourself. If you
            would rather I run it for you, I can; that is an option, never a
            lock-in.
          </p>
          <Link
            href="/services#digital-arm"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-md bg-white text-navy-deep font-semibold hover:bg-mist transition mt-8"
          >
            See how the Digital Arm works
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Bigger projects */}
        <div className="bg-mist border border-line rounded-lg p-6 sm:p-10 mt-6">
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
                One Front Door
              </p>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-navy-ink mt-3">
                A bigger project?
              </h3>
            </div>
          </div>
          <p className="text-ink-soft leading-relaxed mt-4 max-w-3xl">
            Some jobs are bigger than one pair of hands: a deeper
            transformation, a new system across the whole business, work that
            needs developers or other specialists I do not keep in-house.
            For those, I act as your front end. I scope the whole project,
            choose the third-party companies from my partner network, manage
            them day to day, and handle the vendor side, including software
            purchasing and licences. They do their parts; I answer for the
            whole. You explain it once, to one person, and you call that same
            person when anything needs attention.
          </p>
          <Link
            href="/services#procurement"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy mt-6"
          >
            See Technology Procurement and Advisory
            <ArrowRight className="w-4 h-4" />
          </Link>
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
