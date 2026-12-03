import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "About",
  description:
    "About Briden Advisory and its founder, Chris Briden: twenty years of technology and sales leadership across BlackBerry, Red Hat, New Relic, Datadog, CloudBees and Docker, now applied to small businesses across the Greater Toronto Area. Honours BBA, Wilfrid Laurier University.",
  alternates: { canonical: "https://bridenadvisory.com/about" },
};

const TIMELINE = [
  {
    company: "Docker",
    role: "Strategic Account Executive",
    period: "2026 to present",
    points: [
      "Strategic accounts across Canada and New England",
    ],
  },
  {
    company: "CloudBees",
    role: "Regional Director, Canada",
    period: "2020 to 2025",
    points: [
      "Ran Canada as a roughly $4M region, growing 25% year over year",
      "Recruited and onboarded the Canadian channel, cloud and systems integrator partners",
      "Led DevOps modernization programs at Canada's largest banks and enterprises",
      "Hired, onboarded and coached the local sales team",
    ],
  },
  {
    company: "Datadog",
    role: "Sales, public sector accounts",
    period: "Public sector",
    points: [
      "Learned the ins and outs of selling into the public sector: formal RFP responses, procurement rules and fixed evaluation criteria",
      "First-hand experience of how government buying decisions get made, and what a strong proposal has to answer",
    ],
  },
  {
    company: "New Relic",
    role: "Senior Enterprise Account Executive",
    period: "2019 to 2020",
    points: [
      "Promoted to senior enterprise account executive within six months",
      "Ran a portfolio of 15 enterprise accounts",
    ],
  },
  {
    company: "Red Hat",
    role: "Enterprise Account Executive",
    period: "2012 to 2019",
    points: [
      "Grew the territory year after year across seven years",
      "Largest new-logo deal of the year in FY14: $800K with a major insurer",
      "Largest professional services deal of the year in FY16: $1M in financial services",
      "Repeatedly recognized as one of the top sellers on the team",
    ],
  },
  {
    company: "BlackBerry",
    role: "Channel Account Manager",
    period: "2009 to 2012",
    points: [
      "Co-selling with reseller partners across the channel",
      "Named Channel Rep of the Quarter twice",
      "Closed the largest net-new services contract of 2009",
    ],
  },
];

const METHODOLOGIES = [
  "Command of the Message",
  "MEDDPICC",
  "Challenger: Teach, Tailor, Take Control",
  "SPI Solution Selling",
  "Value selling",
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-paper text-ink">
      <Navbar />

      <section className="border-b border-line">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-20 grid md:grid-cols-[auto_1fr] gap-10 items-start">
          <div className="text-center md:text-left">
            <Image
              src="/chris-briden.jpg"
              alt="Chris Briden"
              width={150}
              height={150}
              className="rounded-2xl border border-line shadow-sm mx-auto md:mx-0"
              priority
            />
            <p className="text-sm text-ink-soft mt-4 leading-relaxed">
              Vaughan, Ontario
              <br />
              Serving the Greater Toronto Area
            </p>
          </div>
          <div className="max-w-2xl">
            <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.18em] text-navy">
              About
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-bold leading-[1.1] text-navy-ink mt-4">
              Technology and AI experience, applied to your business.
            </h1>
            <div className="space-y-4 text-lg text-ink-soft leading-relaxed mt-6">
              <p>
                I am Chris Briden. For twenty years I have worked in
                technology and sales leadership at companies like BlackBerry,
                Red Hat, New Relic, Datadog, CloudBees and Docker. Now I do
                that work for small businesses across the Greater Toronto
                Area: owners who are good at their craft and tired of losing
                hours to quoting, invoicing, follow-up and a phone that rings
                while they work.
              </p>
              <p>
                Briden Advisory is a one-person practice, on purpose. When
                you call, you get me. When we plan, we plan in plain
                language. And everything we build has to work in a business
                where the owner is also the sales team, the service team and
                the finance department.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* The story */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-16">
        <div className="max-w-3xl">
          <h2 className="font-display text-3xl font-bold text-navy-ink">
            The through line is building
          </h2>
          <div className="space-y-4 text-ink-soft leading-relaxed mt-5">
            <p>
              I started at BlackBerry in 2009, working the channel: co-selling
              with reseller partners and learning how a product actually
              reaches a customer. I was named Channel Rep of the Quarter
              twice, and closed the largest net-new services contract of 2009.
            </p>
            <p>
              At Red Hat I spent seven years building an enterprise territory
              and growing it year after year. That work included the largest
              new-logo deal of FY14, an $800K deal with a major insurer, and
              the largest professional services deal of FY16, $1M in financial
              services, and I was repeatedly recognized as one of the top
              sellers on the team. At New Relic I carried a portfolio of 15
              enterprise accounts and was promoted to senior within six
              months.
            </p>
            <p>
              At Datadog I sold into the public sector, and that is where I
              learned how government actually buys: formal RFP responses,
              procurement rules and fixed evaluation criteria. If your
              business sells to government, or wants to, that experience
              matters, because a strong proposal has to answer the process,
              not just pitch the product.
            </p>
            <p>
              The biggest build was CloudBees. As Regional Director for
              Canada from 2020 to 2025, I ran the country as a region: a
              roughly $4M business that grew 25% year over year. I hired,
              onboarded and coached the local sales team, recruited the
              channel, cloud and systems integrator partners behind the
              growth, and led DevOps modernization programs at some of
              Canada's largest banks and enterprises.
            </p>
            <p>
              Today I am a Strategic Account Executive at Docker, carrying
              strategic accounts across Canada and New England. Briden
              Advisory is where I bring the same building instinct to
              businesses a fraction of that size.
            </p>
          </div>
        </div>

        <div className="max-w-3xl mt-12">
          <h2 className="font-display text-3xl font-bold text-navy-ink">
            What this means for a business like yours
          </h2>
          <div className="space-y-4 text-ink-soft leading-relaxed mt-5">
            <p>
              The disciplines that make a large sales organization work are
              not corporate luxuries. A clear offer. A pipeline you can
              trust. Follow-up that never slips. Technology chosen because it
              fits the job: AI where it earns its keep, and proven tools
              where it does not. Those things decide whether a small business
              grows or stalls, too. They just have to be sized for a business
              run by one or two people.
            </p>
            <p>
              So that is how I work: practical systems, honest numbers, plain
              language, and no jargon unless you ask for it. The goal is a
              business that runs better on the days you are out doing the
              work, and growth that does not depend on you being in every
              room.
            </p>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-16 border-t border-line">
        <h2 className="font-display text-3xl font-bold text-navy-ink">The track record</h2>
        <p className="text-ink-soft leading-relaxed mt-3 max-w-2xl">
          The short version, for anyone who wants the facts in one place.
          The employers are large; the lessons translate directly to
          businesses of any size.
        </p>
        <div className="mt-8 space-y-0 max-w-3xl">
          {TIMELINE.map((job, index) => (
            <div
              key={job.company}
              className={`grid sm:grid-cols-[11rem_1fr] gap-3 sm:gap-8 py-7 ${
                index > 0 ? "border-t border-line" : ""
              }`}
            >
              <div>
                <p className="font-display text-xl font-bold text-navy-ink">{job.company}</p>
                <p className="text-sm text-ink-soft mt-1">{job.period}</p>
              </div>
              <div>
                <p className="font-semibold text-navy-deep">{job.role}</p>
                <ul className="mt-3 space-y-2">
                  {job.points.map((point) => (
                    <li key={point} className="text-ink-soft leading-relaxed flex gap-2.5">
                      <span className="text-navy mt-1.5 shrink-0 block w-1.5 h-1.5 rounded-full bg-navy" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Methodologies and education */}
      <section className="bg-mist border-y border-line">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-16 grid md:grid-cols-2 gap-10">
          <div>
            <h2 className="font-display text-2xl font-bold text-navy-ink">
              The methodology behind it
            </h2>
            <ul className="mt-5 space-y-2.5">
              {METHODOLOGIES.map((item) => (
                <li key={item} className="flex gap-2.5 text-ink-soft leading-relaxed">
                  <span className="text-navy mt-1.5 shrink-0 block w-1.5 h-1.5 rounded-full bg-navy" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="text-ink-soft leading-relaxed mt-5">
              You will not hear these names unless you ask. They are the
              background discipline; what you get is plain language, a clear
              process and honest numbers.
            </p>
          </div>
          <div>
            <h2 className="font-display text-2xl font-bold text-navy-ink">Education</h2>
            <p className="text-ink-soft leading-relaxed mt-5">
              Honours Bachelor of Business Administration, Wilfrid Laurier
              University, 2007.
            </p>
            <h2 className="font-display text-2xl font-bold text-navy-ink mt-10">Working style</h2>
            <p className="text-ink-soft leading-relaxed mt-5">
              Land-and-expand thinking; partners and referrals as a pipeline
              source, not an afterthought; forecast discipline; and AI used as
              a working tool, not a talking point. I run my own operation
              with AI tooling daily, so the advice comes from practice. That
              career has also meant working alongside many resellers, systems
              integrators and technology stacks, which is where the
              procurement and partner advisory work comes from: I know how
              the selling side builds its prices, because it was my side.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-16 text-center">
        <h2 className="font-display text-3xl font-bold text-navy-ink">
          Want this experience working on your business?
        </h2>
        <p className="text-ink-soft leading-relaxed mt-4 max-w-xl mx-auto">
          Every enquiry gets a personal reply, and the first conversation is
          about your business, not a pitch.
        </p>
        <Link
          href="/contact"
          className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-md bg-navy-deep text-white font-semibold hover:bg-navy transition mt-7"
        >
          Get in touch
          <ArrowRight className="w-4 h-4" />
        </Link>
      </section>

      <Footer />
    </div>
  );
}
