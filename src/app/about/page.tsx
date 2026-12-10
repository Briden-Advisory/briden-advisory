import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ArrowRight, Linkedin } from "lucide-react";
import { AssessmentButton } from "@/components/AssessmentCta";
import { CHRIS_BRIDEN_ID, ORGANIZATION_ID } from "@/lib/guides";
import { PROOF_STATS } from "@/lib/credibility";
import { SITE_URL } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "About",
  description:
    "Chris Briden: twenty years of technology and sales leadership at BlackBerry, Red Hat, New Relic, Datadog, CloudBees and Docker, now applied to GTA small businesses.",
  path: "/about",
});

const PRINCIPLES = [
  {
    title: "Consultative and solution oriented",
    body: "We start from the problem your business actually has, not from a product or a tool. The recommendation follows the diagnosis.",
  },
  {
    title: "A challenger mentality",
    body: "Expect to be challenged. The changes that move a business are often a break from how things have always been done, and I will say so plainly. Changing the status quo is the point.",
  },
  {
    title: "Best-of-breed technology",
    body: "We pick the best technology for each job: AI where it earns its keep, proven tools where they serve better. I have no vendor to push.",
  },
  {
    title: "Support and mentorship to operationalize",
    body: "The work does not end with a recommendation. I support and mentor the business to put the changes into daily operation, so they stick long after the engagement ends.",
  },
];

// Person structured data for Chris Briden, using only facts stated on
// this page. The @id matches the founder in the site-wide JSON-LD and the
// author on each guide.
const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": CHRIS_BRIDEN_ID,
  name: "Chris Briden",
  url: `${SITE_URL}/about`,
  image: `${SITE_URL}/chris-briden.jpg`,
  jobTitle: "Business Consultant",
  worksFor: { "@type": "ProfessionalService", "@id": ORGANIZATION_ID, name: "Briden Advisory" },
  sameAs: ["https://www.linkedin.com/in/chrisbriden/"],
  alumniOf: { "@type": "CollegeOrUniversity", name: "Wilfrid Laurier University" },
};

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-paper text-ink">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />
      <Navbar />
      <main>

      <section className="border-b border-line">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-20 grid md:grid-cols-[auto_1fr] gap-10 items-start">
          <div className="text-center md:text-left">
            <Image
              src="/chris-briden.jpg"
              alt="Chris Briden"
              width={150}
              height={150}
              className="rounded-2xl border border-line shadow-sm mx-auto md:mx-0 object-cover"
              priority
            />
            <p className="text-sm text-ink-soft mt-4 leading-relaxed">
              Serving the Greater Toronto Area
              <br />
              Based in Vaughan, Ontario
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
                Briden Advisory is small and owner-led, on purpose. When
                you call, you get me. When we plan, we plan in plain
                language. And everything we build has to work in a business
                where the owner is also the sales team, the service team and
                the finance department.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-16">
        <div className="max-w-3xl">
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

      {/* Credibility, merged (Chris, Dec 10 2026): the home page
          credibility section merged with the methodology, education and
          working style that used to sit here on their own, overlap
          removed, as one deeper credibility section. */}
      <section className="bg-mist border-y border-line">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-16">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-navy">
            Credibility
          </p>
          <h2 className="font-display text-3xl font-bold text-navy-ink mt-3">
            Corporate experience, earned the hard way
          </h2>
          <p className="text-ink-soft leading-relaxed mt-4 max-w-3xl">
            I am Chris Briden, based in Vaughan, with twenty years in
            enterprise sales and operations at companies like BlackBerry, Red
            Hat, Docker, Datadog and CloudBees. The advice is practical because it was earned in rooms where the
            numbers were large and the scrutiny was real. Here is the short
            version of the track record behind it.
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mt-10">
            {PROOF_STATS.map((stat) => (
              <div key={stat.figure}>
                <p className="font-display text-2xl font-bold text-navy-ink leading-tight">
                  {stat.figure}
                </p>
                <p className="text-sm text-ink-soft leading-relaxed mt-2">{stat.label}</p>
              </div>
            ))}
          </div>

          <div className="grid md:grid-cols-2 gap-10 mt-14">
            <div>
              <h2 className="font-display text-2xl font-bold text-navy-ink">
                The methodology behind it
              </h2>
              <p className="text-ink-soft leading-relaxed mt-5">
                How I work with a business is a methodology of its own. It is
                not a sales framework; it is how we will work on your business
                together.
              </p>
              <ul className="mt-5 space-y-4">
                {PRINCIPLES.map((item) => (
                  <li key={item.title} className="flex gap-2.5 text-ink-soft leading-relaxed">
                    <span className="text-navy mt-2 shrink-0 block w-1.5 h-1.5 rounded-full bg-navy" />
                    <span>
                      <strong className="font-semibold text-navy-ink">{item.title}.</strong>{" "}
                      {item.body}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="font-display text-2xl font-bold text-navy-ink">Education</h2>
              <p className="text-ink-soft leading-relaxed mt-5">
                Honours Bachelor of Business Administration, Wilfrid Laurier
                University, 2007.
              </p>
              <h2 className="font-display text-2xl font-bold text-navy-ink mt-10">Working style</h2>
              <p className="text-ink-soft leading-relaxed mt-5">
                Consultative, always: decisions are made with you, the owner,
                not handed down to you. Plain language: if something cannot be
                explained simply, it is not ready. Concise communication:
                short, clear updates and agreed next steps, so you always know
                where things stand. And accountability: we agree the outcomes
                up front, track them with honest numbers, and I own my side of
                delivering them.
              </p>
            </div>
          </div>

          {/* LinkedIn, given proper room as part of the credibility
              section, with the LinkedIn icon (Chris, Dec 10 2026). */}
          <div className="mt-12">
            <Link
              href="https://www.linkedin.com/in/chrisbriden/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 font-semibold text-navy-deep hover:text-navy transition"
            >
              <span className="inline-flex items-center justify-center w-7 h-7 rounded bg-navy text-white shrink-0">
                <Linkedin className="w-4 h-4" aria-hidden="true" />
              </span>
              View my LinkedIn profile
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Page close: the body call to action, "Book a free assessment" */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-16 text-center">
        <h2 className="font-display text-3xl font-bold text-navy-ink">
          Want this experience working on your business?
        </h2>
        <p className="text-ink-soft leading-relaxed mt-4 max-w-xl mx-auto">
          Every enquiry gets a personal reply, and the first conversation is
          about your business, not a pitch.
        </p>
        <AssessmentButton className="mt-7" />
      </section>

      </main>
      <Footer />
    </div>
  );
}
