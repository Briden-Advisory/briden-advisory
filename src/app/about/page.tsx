import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "About",
  description:
    "About Briden Advisory and its founder, Chris Briden: fifteen years of enterprise sales and leadership across BlackBerry, Red Hat, New Relic, Datadog, CloudBees and Docker, now applied to small and medium businesses across the Greater Toronto Area. Honours BBA, Wilfrid Laurier University.",
  alternates: { canonical: "https://bridenadvisory.com/about" },
};

const TIMELINE = [
  {
    company: "Docker",
    role: "Strategic Account Executive",
    period: "2026 to present",
    points: [
      "Strategic accounts across Canada and New England",
      "Selling into large enterprises where AI governance and developer platform decisions sit with senior technology leadership",
    ],
  },
  {
    company: "CloudBees",
    role: "Regional Director, Canada",
    period: "2020 to 2025",
    points: [
      "Ran Canada as a sales region: a roughly $4M enterprise business growing 25% year over year",
      "Delivered revenue growth across the region year after year",
      "Recruited and onboarded the Canadian channel, cloud and systems integrator partner ecosystem",
      "Led DevOps modernization programs at Canada's largest banks and enterprises",
      "Hired, onboarded and coached the local sales team; built an AI landing playbook and secured key new logos",
    ],
  },
  {
    company: "Datadog",
    role: "Sales, public sector accounts",
    period: "A shorter stop",
    points: [
      "Worked with public sector clients, where purchasing runs through formal RFP responses, procurement rules and fixed evaluation criteria",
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
      "Repeatedly recognized as one of the top sellers on the sales team, year after year",
      "Grew the territory steadily across seven years, through new logos, renewals and expansion",
      "Largest new-logo deal of the year in FY14: $800K with a major insurer",
      "Largest professional services deal of the year in FY16: $1M in financial services",
    ],
  },
  {
    company: "BlackBerry",
    role: "Channel Account Manager",
    period: "2009 to 2012",
    points: [
      "Co-selling with reseller partners across the channel",
      "Named Channel Rep of the Quarter twice",
      "Closed the largest net-new services contract of 2009, at $140K",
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
              Corporate experience, applied to your business.
            </h1>
            <div className="space-y-4 text-lg text-ink-soft leading-relaxed mt-6">
              <p>
                I have spent more than fifteen years in enterprise B2B sales,
                always where the deals are complex and the buying committees
                are large: infrastructure, DevOps and developer platforms sold
                to banks, insurers, public sector organizations and large
                enterprises.
              </p>
              <p>
                The through line is building. At Red Hat it was a territory
                I grew year after year. At CloudBees it was a whole country:
                I ran Canada as a region, hired the team, recruited the
                partners and grew the business 25% year over year. At
                Datadog, a shorter stop, I worked with public sector
                clients, which is where I learned how government buying
                actually works from the seller's side of the table. At
                Docker I carry strategic accounts across Canada and New
                England.
              </p>
              <p>
                Here is what I have learned from that career: the disciplines
                that make a large sales organization work are not corporate
                luxuries. A clear offer, a pipeline you can trust, follow-up
                that never slips and a team that knows what good looks like;
                these decide whether a small business grows or stalls, too.
                They just have to be sized for a business where the owner is
                also the sales team, the service team and the finance
                department.
              </p>
              <p>
                That is the work I do now for small and medium businesses
                across the Greater Toronto Area: practical AI, lead
                generation, sales process and strategy, delivered in plain
                language and built to run without me in the room.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-16">
        <h2 className="font-display text-3xl font-bold text-navy-ink">The track record</h2>
        <p className="text-ink-soft leading-relaxed mt-3 max-w-2xl">
          This is the background the advice comes from. The employers are
          large; the lessons translate directly to businesses of any size.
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
              a working tool. I run my own operation with AI tooling daily,
              and I sell AI governance into enterprises, so the AI advice
              comes from practice on both sides of the table. Fifteen years
              of selling has also meant working alongside many resellers,
              systems integrators and technology stacks, which is where the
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
