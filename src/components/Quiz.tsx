"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { ConversationButton } from "@/components/AssessmentCta";
import {
  EVENT_QUIZ_COMPLETED,
  EVENT_QUIZ_EMAIL_SUBMITTED,
  EVENT_QUIZ_STARTED,
  trackEvent,
} from "@/lib/analytics";
import {
  COST_LABEL,
  HOURLY_RATE,
  MAX_SCORE,
  Q6,
  QUESTIONS,
  SORTING,
  TOTAL_STEPS,
  computeResult,
  formatMoney,
  hoursText,
  type SortingAnswers,
  type SortingKey,
} from "@/lib/quiz";

const inputClass =
  "w-full rounded-md border border-line bg-paper px-3.5 py-2.5 text-ink placeholder:text-ink-soft/50 focus:outline-none focus:ring-2 focus:ring-navy/40 focus:border-navy transition";

const optionClass = (selected: boolean) =>
  `w-full text-left rounded-md border-2 px-4 py-3.5 text-base font-semibold transition focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-navy/40 ${
    selected
      ? "border-navy-deep bg-navy-deep text-white"
      : "border-line bg-paper text-navy-ink hover:border-navy hover:bg-mist"
  }`;

async function post(payload: Record<string, unknown>) {
  const response = await fetch("/api/quiz", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  if (!response.ok) {
    const data = await response.json().catch(() => null);
    throw new Error(data?.error || "Something went wrong.");
  }
}

export default function Quiz() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [done, setDone] = useState(false);
  const advanceTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const recorded = useRef(false);
  const started = useRef(false);

  useEffect(() => {
    return () => {
      if (advanceTimer.current) clearTimeout(advanceTimer.current);
    };
  }, []);

  // Move focus to the question (or the results) when the step changes.
  useEffect(() => {
    if (step > 0 || done) headingRef.current?.focus();
  }, [step, done]);

  const isComplete = done && answers.length === TOTAL_STEPS;

  // Record the completed quiz once, as soon as the results show.
  useEffect(() => {
    if (!isComplete || recorded.current) return;
    recorded.current = true;
    const result = computeResult(answers);
    trackEvent(EVENT_QUIZ_COMPLETED, { band: result.band.key, score: String(result.score) });
    post({ type: "result", answers }).catch(() => {
      // The visitor still sees their score if recording fails.
    });
  }, [isComplete, answers]);

  function choose(index: number) {
    if (advanceTimer.current) return;
    if (!started.current) {
      started.current = true;
      trackEvent(EVENT_QUIZ_STARTED);
    }
    if (answers[step] !== index) recorded.current = false;
    const next = answers.slice(0, step);
    next[step] = index;
    setAnswers(next);
    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    advanceTimer.current = setTimeout(
      () => {
        advanceTimer.current = null;
        if (step === TOTAL_STEPS - 1) setDone(true);
        else setStep(step + 1);
      },
      reduce ? 0 : 280,
    );
  }

  function back() {
    if (advanceTimer.current) {
      clearTimeout(advanceTimer.current);
      advanceTimer.current = null;
    }
    if (done) {
      setDone(false);
      return;
    }
    if (step > 0) setStep(step - 1);
  }

  if (isComplete) {
    return <Results answers={answers} headingRef={headingRef} onBack={back} />;
  }

  const isQ6 = step === TOTAL_STEPS - 1;
  const prompt = isQ6 ? Q6.prompt : QUESTIONS[step].prompt;
  const labels = isQ6 ? Q6.options.map((o) => o.label) : QUESTIONS[step].options.map((o) => o.label);
  const pct = Math.round((step / TOTAL_STEPS) * 100);

  return (
    <div>
      <div
        role="progressbar"
        aria-label="Quiz progress"
        aria-valuemin={0}
        aria-valuemax={TOTAL_STEPS}
        aria-valuenow={step + 1}
        aria-valuetext={`Question ${step + 1} of ${TOTAL_STEPS}`}
        className="h-2 rounded-full bg-mist border border-line overflow-hidden"
      >
        <div className="h-full bg-navy-deep transition-all duration-300 motion-reduce:transition-none" style={{ width: `${pct + Math.round(100 / TOTAL_STEPS)}%` }} />
      </div>
      <p className="text-sm font-semibold text-navy mt-3" aria-live="polite">
        Question {step + 1} of {TOTAL_STEPS}
      </p>

      <h2
        ref={headingRef}
        tabIndex={-1}
        className="font-display text-2xl sm:text-3xl font-bold text-navy-ink mt-3 leading-snug focus:outline-none"
      >
        {prompt}
      </h2>
      {isQ6 && <p className="text-sm text-ink-soft mt-2">This one is not scored.</p>}

      <div role="group" aria-label={prompt} className="mt-6 grid gap-3">
        {labels.map((label, i) => (
          <button
            key={label}
            type="button"
            aria-pressed={answers[step] === i}
            onClick={() => choose(i)}
            className={optionClass(answers[step] === i)}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="mt-6 h-9">
        {step > 0 && (
          <button
            type="button"
            onClick={back}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy border-b border-navy/40 pb-0.5 hover:border-navy transition"
          >
            <ArrowLeft className="w-4 h-4" />
            Back
          </button>
        )}
      </div>
    </div>
  );
}

function Results({
  answers,
  headingRef,
  onBack,
}: {
  answers: number[];
  headingRef: React.RefObject<HTMLHeadingElement | null>;
  onBack: () => void;
}) {
  const result = computeResult(answers);
  const { band, biggestLeak } = result;

  return (
    <div>
      <div className="h-2 rounded-full bg-mist border border-line overflow-hidden" aria-hidden="true">
        <div className="h-full bg-navy-deep w-full" />
      </div>

      <div className="bg-navy-deep text-white rounded-lg p-6 sm:p-8 mt-6">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/60">Your Leak Score</p>
        <h2 ref={headingRef} tabIndex={-1} className="font-display text-5xl font-bold mt-3 focus:outline-none">
          {result.score} <span className="text-2xl text-white/70">out of {MAX_SCORE}</span>
        </h2>
        <p className="text-xl font-semibold mt-2">{band.name}</p>
      </div>

      <p className="text-lg text-ink-soft leading-relaxed mt-6">{band.verdict}</p>

      {band.tier ? (
        <p className="mt-3 text-ink-soft leading-relaxed">
          <Link href={band.tier.href} className="font-semibold text-navy-deep border-b border-navy/40 pb-0.5 hover:border-navy transition">
            See what is in {band.tier.name} ({band.tier.price})
          </Link>
        </p>
      ) : (
        <p className="mt-3 text-ink-soft leading-relaxed">
          Start with the{" "}
          <Link href="/guides" className="font-semibold text-navy-deep border-b border-navy/40 pb-0.5 hover:border-navy transition">
            free guides and checklists
          </Link>
          , and try the five prompts by email below.
        </p>
      )}

      <div className="mt-8 space-y-5">
        {biggestLeak && (
          <div className="border border-line rounded-lg p-5 sm:p-6">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-navy">Your biggest leak</p>
            <p className="font-display text-xl font-bold text-navy-ink mt-2">{biggestLeak.leak}</p>
            <p className="text-ink-soft leading-relaxed mt-2">{biggestLeak.leakDetail}</p>
          </div>
        )}
        <div className="border border-line rounded-lg p-5 sm:p-6">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-navy">What admin costs you</p>
          <p className="font-display text-3xl font-bold text-navy-ink mt-2">
            {formatMoney(result.yearlyCost)} a year
          </p>
          <p className="text-ink-soft leading-relaxed mt-2">
            That is {COST_LABEL}
          </p>
          <p className="text-sm text-ink-soft leading-relaxed mt-2">
            The math: {hoursText(result.hoursPerWeek)} (we count your answer as {result.hoursPerWeek}{" "}
            {result.hoursPerWeek === 1 ? "hour" : "hours"}) x ${HOURLY_RATE} x 52 weeks. It is your number, not a promised saving.
          </p>
        </div>
        <p className="text-lg text-navy-ink leading-relaxed">
          You said <strong>{result.q6Reflect}</strong>. That is the first thing we would wire up.
        </p>
      </div>

      <div className="mt-8">
        <p className="text-ink-soft leading-relaxed max-w-xl">
          This quiz diagnoses. The free assessment, 30 to 45 minutes about how your business actually runs, prescribes:
          a written recommendation naming the right starting tier, or an honest &ldquo;not yet.&rdquo;
        </p>
        <ConversationButton href="/contact" className="mt-4" />
      </div>

      <DetailsForm answers={answers} />

      <div className="mt-8 h-9">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy border-b border-navy/40 pb-0.5 hover:border-navy transition"
        >
          <ArrowLeft className="w-4 h-4" />
          Change my last answer
        </button>
      </div>
    </div>
  );
}

function DetailsForm({ answers }: { answers: number[] }) {
  const [sorting, setSorting] = useState<SortingAnswers>({});
  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(false);
  const [website, setWebsite] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sentEmail" | "sentSorting" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const hasEmail = email.trim() !== "";
  const hasSorting = Object.keys(sorting).length > 0;

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    if (!hasEmail && !hasSorting) return;
    if (hasEmail && !consent) {
      setStatus("error");
      setErrorMessage("Please tick the box to confirm you want the email.");
      return;
    }
    setStatus("sending");
    setErrorMessage("");
    try {
      await post({
        type: "details",
        answers,
        sorting,
        email: hasEmail ? email.trim() : "",
        consent: hasEmail && consent,
        website,
      });
      if (hasEmail) trackEvent(EVENT_QUIZ_EMAIL_SUBMITTED);
      setStatus(hasEmail ? "sentEmail" : "sentSorting");
    } catch (err) {
      setStatus("error");
      setErrorMessage(err instanceof Error ? err.message : "Something went wrong.");
    }
  }

  if (status === "sentEmail" || status === "sentSorting") {
    return (
      <div className="border border-line rounded-lg bg-mist p-6 mt-10" role="status">
        <p className="font-display text-xl font-bold text-navy-ink">
          {status === "sentEmail" ? "On its way." : "Thanks, saved."}
        </p>
        <p className="text-ink-soft leading-relaxed mt-2">
          {status === "sentEmail"
            ? "Check your inbox for your one-pager and the five prompts. If it is not there in a few minutes, look in spam."
            : "Those answers will make your free assessment more useful."}
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="mt-10 border-t border-line pt-8 space-y-8" noValidate>
      <div>
        <h3 className="font-display text-2xl font-bold text-navy-ink">Four quick questions, so your free assessment is useful</h3>
        <p className="text-sm text-ink-soft mt-2">Optional. These do not change your score.</p>
        <div className="mt-5 grid sm:grid-cols-2 gap-5">
          {(Object.keys(SORTING) as SortingKey[]).map((key) => (
            <div key={key}>
              <label htmlFor={`sort-${key}`} className="block text-sm font-semibold text-navy-deep mb-1.5">
                {SORTING[key].label}
              </label>
              <select
                id={`sort-${key}`}
                value={sorting[key] ?? ""}
                onChange={(e) => {
                  const next = { ...sorting };
                  if (e.target.value) next[key] = e.target.value;
                  else delete next[key];
                  setSorting(next);
                }}
                className={inputClass}
              >
                <option value="">Choose one</option>
                {SORTING[key].options.map((o) => (
                  <option key={o} value={o}>
                    {o}
                  </option>
                ))}
              </select>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h3 className="font-display text-2xl font-bold text-navy-ink">
          Want this as a one-pager, plus five prompts to try on your own AI tonight?
        </h3>
        <div className="mt-4 max-w-md">
          <label htmlFor="quiz-email" className="block text-sm font-semibold text-navy-deep mb-1.5">
            Your email
          </label>
          <input
            id="quiz-email"
            type="email"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={inputClass}
            placeholder="jane@yourbusiness.ca"
          />
          {/* Honeypot: hidden from people, filled in by bots. */}
          <div className="hidden" aria-hidden="true">
            <label>
              Website
              <input tabIndex={-1} autoComplete="off" value={website} onChange={(e) => setWebsite(e.target.value)} />
            </label>
          </div>
          <div className="flex items-start gap-3 mt-4">
            <input
              id="quiz-consent"
              type="checkbox"
              checked={consent}
              onChange={(e) => setConsent(e.target.checked)}
              className="mt-1 h-4 w-4 shrink-0 rounded border-line accent-navy-deep"
            />
            <label htmlFor="quiz-consent" className="text-sm text-ink leading-relaxed">
              Yes, please email me the one-pager and the five prompts, and one follow-up email a few days later.
              Nothing after that, and every email has a one-click unsubscribe link. See the{" "}
              <Link href="/privacy" className="font-semibold text-navy-deep border-b border-navy/40 hover:border-navy">
                privacy page
              </Link>
              .
            </label>
          </div>
        </div>
      </div>

      {status === "error" && (
        <p role="alert" className="text-sm text-rust-deep font-semibold">
          {errorMessage}
        </p>
      )}

      <button
        type="submit"
        disabled={status === "sending" || (!hasEmail && !hasSorting)}
        className="inline-flex items-center justify-center gap-2 rounded-md border-2 border-navy-deep px-5 py-3 font-semibold text-navy-deep transition hover:bg-mist focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-navy/40 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {status === "sending" ? "Sending..." : hasEmail ? "Email me the one-pager and prompts" : "Save my answers"}
        <ArrowRight className="w-4 h-4 shrink-0 text-rust" />
      </button>
    </form>
  );
}
