import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { TierPriceNote } from "@/components/TierPricing";
import { FIX_A_LEAK_COPY } from "@/lib/tiers";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = pageMetadata({
  title: "Fix a Leak: missed calls, quotes and follow-up",
  description:
    "Fix a Leak: a C$500 diagnostic with a written fix list, or single-system sprints from C$750, from missed-call text-back to quote follow-up, for GTA businesses.",
  path: "/services/fix-a-leak",
});

function jobId(title: string) {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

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

// Layout of the diagnostic's written fix list. A sample only: the
// bracketed lines are placeholders, not findings from a real business.
const SAMPLE_FIX_LIST = [
  { area: "Phones", found: "[What we found when we audited your phones]", fix: "[The fix, in writing]" },
  { area: "Inbox", found: "[What we found when we audited your inbox]", fix: "[The fix, in writing]" },
  { area: "Follow-up", found: "[What we found when we audited your follow-up]", fix: "[The fix, in writing]" },
];

export default function FixALeakPage() {
  return (
    <div className="min-h-screen bg-paper text-ink">
      <Navbar />

      {/* Hero */}
      <section className="border-b border-line">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-20">
          <div className="flex items-center gap-5">
            <Image
              src="/fix-a-leak-icon.webp"
              alt="Fix a Leak"
              width={72}
              height={72}
              className="rounded-md shrink-0"
            />
            <div>
              <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.18em] text-navy">
                Services · Tier 1 of 3: one job, done properly
              </p>
              <h1 className="font-display text-4xl sm:text-5xl font-bold leading-[1.1] text-navy-ink mt-3">
                Fix a Leak
              </h1>
            </div>
          </div>
          <p className="text-lg text-ink-soft leading-relaxed mt-6 max-w-3xl">
            Most owners do not need everything at once. They need one painful
            job fixed properly, then the next. A Fix a Leak sprint is one
            scoped fix, priced in writing before we start, with a finish line
            you can check. These are the fixes owners usually pick.
          </p>
          <TierPriceNote copy={FIX_A_LEAK_COPY} className="mt-8" />
          <div className="flex flex-col sm:flex-row gap-3 mt-8">
            <Link
              href="/contact?offer=fix-a-leak"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-md bg-navy-deep text-white font-semibold hover:bg-navy transition"
            >
              Book a conversation
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/guides/missed-call-checklist"
              className="inline-flex items-center justify-center px-6 py-3 rounded-md border border-line text-navy-deep font-semibold hover:bg-mist transition"
            >
              Try the missed-call checklist
            </Link>
          </div>
        </div>
      </section>

      {/* The jobs */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-16">
        <div className="grid sm:grid-cols-2 gap-6">
          {FIXES.map((job) => (
            <div
              key={job.title}
              id={jobId(job.title)}
              className="border border-line rounded-lg p-6 scroll-mt-24"
            >
              <h2 className="font-display text-xl font-bold text-navy-ink">
                <a href={`#${jobId(job.title)}`} className="hover:underline">
                  {job.title}
                </a>
              </h2>
              <p className="text-ink-soft leading-relaxed mt-2.5">{job.desc}</p>
              <p className="text-sm font-semibold text-navy-deep mt-4">{job.done}</p>
            </div>
          ))}
        </div>
        <p className="text-ink-soft leading-relaxed mt-10 max-w-3xl">
          One job at a time, each with a finish line. When the first one
          proves itself, we talk about the second.
        </p>
        <p className="text-ink-soft leading-relaxed mt-4 max-w-3xl">
          Not sure which job comes first? Work through the{" "}
          <Link href="/guides/missed-call-checklist" className="font-semibold text-navy-deep hover:underline">
            missed-call checklist
          </Link>{" "}
          and pick the box that hurts most.
        </p>
      </section>

      {/* Sample of the diagnostic deliverable */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-14 sm:pb-16">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-navy">
          Sample
        </p>
        <h2 className="font-display text-3xl font-bold text-navy-ink mt-3">
          What the C$500 diagnostic hands you
        </h2>
        <p className="text-ink-soft leading-relaxed mt-4 max-w-3xl">
          We audit your phones, inbox, and follow-up, and hand you a written
          fix list. This sample shows the layout only; it is not a real
          business, and your fix list is written for your business.
        </p>
        <div className="border border-dashed border-navy/40 rounded-lg mt-8 overflow-hidden">
          <p className="bg-mist px-6 py-3 text-sm font-semibold text-navy-deep border-b border-line">
            Sample fix list (layout only)
          </p>
          <ol className="divide-y divide-line">
            {SAMPLE_FIX_LIST.map((row, index) => (
              <li key={row.area} className="px-6 py-5 grid sm:grid-cols-[10rem_1fr] gap-2 sm:gap-6">
                <p className="font-semibold text-navy-ink">
                  {index + 1}. {row.area}
                </p>
                <div className="text-ink-soft leading-relaxed">
                  <p>
                    <span className="font-semibold text-navy-deep">Found:</span> {row.found}
                  </p>
                  <p className="mt-1">
                    <span className="font-semibold text-navy-deep">Fix:</span> {row.fix}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-14 sm:pb-16">
        <div className="bg-mist border border-line rounded-lg p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
          <div>
            <h3 className="font-display text-2xl font-bold text-navy-ink">
              Book a conversation about Fix a Leak
            </h3>
            <p className="text-ink-soft leading-relaxed mt-2 max-w-xl">
              Tell me which job is costing you the most. I will reply with an
              honest read on the fix, and how it would work.
            </p>
          </div>
          <Link
            href="/contact?offer=fix-a-leak"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-md bg-navy-deep text-white font-semibold hover:bg-navy transition shrink-0"
          >
            Book a conversation
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
