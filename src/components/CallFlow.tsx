// "When the phone rings on a job": a four-step, typography-led walk through
// what the tiers do with a call. Wording is drawn from the approved tier
// copy; it describes the service, not a client result.
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const STEPS = [
  {
    label: "The phone rings",
    title: "You are under a sink.",
    body: "Evenings, weekends or mid-job, the call still gets answered instead of going to voicemail.",
  },
  {
    label: "It is answered",
    title: "The assistant picks up.",
    body: "It says up front that it is an assistant, qualifies the caller, and answers the common questions.",
  },
  {
    label: "It is booked",
    title: "The job lands in your calendar.",
    body: "Routine calls are booked straight in. Urgent calls are transferred to you.",
  },
  {
    label: "Nothing slips",
    title: "Follow-up runs on its own.",
    body: "Missed calls get a text back, quotes get a polite follow-up, and finished jobs get a review request.",
  },
];

export default function CallFlow() {
  return (
    <section className="border-b border-line">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-20">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-navy">
          What changes
        </p>
        <h2 className="font-display text-3xl sm:text-4xl font-bold text-navy-ink mt-3 max-w-3xl">
          What happens when the phone rings and you are on a job
        </h2>
        <ol className="relative grid md:grid-cols-4 gap-8 md:gap-6 mt-12">
          {/* Connecting line: vertical on phones, horizontal from md up */}
          <span
            aria-hidden="true"
            className="absolute left-[1.05rem] top-2 bottom-2 w-px bg-line md:left-0 md:right-0 md:top-[1.05rem] md:bottom-auto md:w-auto md:h-px"
          />
          {STEPS.map((step, index) => (
            <li key={step.label} className="relative pl-14 md:pl-0">
              <span className="absolute left-0 top-0 md:static flex items-center justify-center w-[2.1rem] h-[2.1rem] rounded-full bg-navy-deep text-white font-display font-bold ring-4 ring-paper">
                {index + 1}
              </span>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-navy md:mt-5">
                {step.label}
              </p>
              <h3 className="font-display text-xl font-bold text-navy-ink mt-2">{step.title}</h3>
              <p className="text-ink-soft leading-relaxed mt-2">{step.body}</p>
            </li>
          ))}
        </ol>
        <div className="mt-12 bg-mist border border-line rounded-lg p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <p className="text-ink-soft leading-relaxed max-w-3xl">
            <span className="font-semibold text-navy-ink">All four steps are One Front Door.</span>{" "}
            The Digital Arm covers the booking, follow-up and reviews, without the voice assistant.
          </p>
          <Link
            href="#pricing"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy-deep border-b border-navy/40 pb-0.5 hover:border-navy transition self-start md:self-auto shrink-0"
          >
            Compare the prices
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
