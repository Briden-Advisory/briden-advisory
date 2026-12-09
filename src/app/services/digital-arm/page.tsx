import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { TierPriceNote } from "@/components/TierPricing";
import { CASL_LINE, DIGITAL_ARM_COPY, DIGITAL_ARM_TERM } from "@/lib/tiers";
import { ArrowRight, CheckCircle2 } from "lucide-react";

export const metadata: Metadata = pageMetadata({
  title: "The Digital Arm: a front office that runs while you work",
  description:
    "The Digital Arm: your CRM, booking, follow-up automations and review engine, built with you and managed by us. C$1,500 to build, then C$650 a month.",
  path: "/services/digital-arm",
});

const DIGITAL_ARM = {
  intro:
    "Some owners do not need more advice. They need hours back. If you run an appointment-based business on your own or with a small crew, your day is the work itself: on site, on the tools, with customers. While you are working, enquiries pile up, quotes go quiet and finished jobs never get a review request. The Digital Arm is the technology we build together to take that digital side off your plate: your CRM, booking, follow-up and reviews, built with you and managed by us, so the work only you can do gets your full attention.",
  example:
    "Picture a plumber out on jobs from morning to evening. While they are under a sink, new enquiries land in one place, customers book a real time online, yesterday's quotes get a polite follow-up, and last week's finished jobs get a review request. The same setup serves any owner-operator whose customers book appointments: trades, home services, clinics, studios and more.",
  bullets: [
    "Your CRM: every enquiry and customer in one place, checked and prioritized, so your time goes to the work most likely to pay",
    "Booking: customers pick a real time online and get reminders before the visit, including a website with booking built in if your business needs one",
    "Follow-up automations: quotes that went quiet get a polite check-in, and invoices and customer follow-ups go out as routine instead of piling up for evenings and weekends",
    "Review engine: a review request after every finished job, so the ratings that help the next customer pick you keep growing",
    "Built with you, in your accounts, then managed by us, so keeping it running is not another job on your list",
    "Guardrails we set together: messages go out in wording you approve, and nothing promises what your business cannot deliver",
  ],
  closing:
    "We build it with you, around how your business already runs, and then we manage it, so it keeps working without you having to babysit it. You keep doing the work your customers pay for. Your digital arm handles the rest.",
};

export default function DigitalArmPage() {
  return (
    <div className="min-h-screen bg-paper text-ink">
      <Navbar />
      <main>

      {/* Hero */}
      <section className="border-b border-line">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-20">
          <div className="flex items-center gap-5">
            <Image
              src="/digital-arm-icon.webp"
              alt="The Digital Arm"
              width={72}
              height={72}
              className="rounded-md shrink-0"
            />
            <div>
              <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.18em] text-navy">
                Services · Tier 2 of 3: built with you, managed by us
              </p>
              <h1 className="font-display text-4xl sm:text-5xl font-bold leading-[1.1] text-navy-ink mt-3">
                The Digital Arm
              </h1>
            </div>
          </div>
          <p className="text-lg text-ink-soft leading-relaxed mt-6 max-w-3xl">
            A front office that runs while you work.
          </p>
          <TierPriceNote copy={DIGITAL_ARM_COPY} term={DIGITAL_ARM_TERM} className="mt-8" />
          <div className="flex flex-col sm:flex-row gap-3 mt-8">
            <Link
              href="/contact?offer=digital-arm"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-md bg-navy-deep text-white font-semibold hover:bg-navy transition"
            >
              Book a conversation
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/guides/front-office-checklist"
              className="inline-flex items-center justify-center px-6 py-3 rounded-md border border-line text-navy-deep font-semibold hover:bg-mist transition"
            >
              Try the front office checklist
            </Link>
          </div>
        </div>
      </section>

      {/* The offer */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-16">
        <div className="bg-navy-ink text-white rounded-lg p-6 sm:p-10">
          <p className="text-white/75 leading-relaxed max-w-3xl">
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
          <p className="text-white/85 font-semibold leading-relaxed mt-7 max-w-3xl">{CASL_LINE}</p>
          <p className="text-white/75 leading-relaxed mt-4 max-w-3xl">
            {DIGITAL_ARM.closing}
          </p>
          <p className="text-white/75 leading-relaxed mt-4 max-w-3xl">
            Want your phone answered around the clock too?{" "}
            <Link href="/services/one-front-door" className="font-semibold text-white underline underline-offset-4 decoration-white/40 hover:decoration-white">
              One Front Door
            </Link>{" "}
            is everything in The Digital Arm, plus an AI voice assistant and a monthly managed campaign.
          </p>
          <Link
            href="/contact?offer=digital-arm"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-md bg-white text-navy-deep font-semibold hover:bg-mist transition mt-8"
          >
            Book a conversation
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-14 sm:pb-16">
        <div className="bg-mist border border-line rounded-lg p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
          <div>
            <h2 className="font-display text-2xl font-bold text-navy-ink">
              Book a conversation about the Digital Arm
            </h2>
            <p className="text-ink-soft leading-relaxed mt-2 max-w-xl">
              Tell me where the hours go in your week. I will reply with an
              honest read on what a digital arm would take off your plate.
              Want to check first? Work through the{" "}
              <Link href="/guides/front-office-checklist" className="font-semibold text-navy-deep hover:underline">
                front office checklist
              </Link>
              .
            </p>
          </div>
          <Link
            href="/contact?offer=digital-arm"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-md bg-navy-deep text-white font-semibold hover:bg-navy transition shrink-0"
          >
            Book a conversation
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      </main>
      <Footer />
    </div>
  );
}
