"use client";

// The cost calculators ("cost of doing it manually" quizzes). Same look,
// focus handling and analytics pattern as the Leak Score quiz: a
// "Cost Quiz Started" event on the first answer and a "Cost Quiz
// Completed" event when the result shows, both with a { quiz } prop.
// Nothing the visitor types is saved or sent anywhere.

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { AssessmentButton } from "@/components/AssessmentCta";
import { EVENT_COST_QUIZ_COMPLETED, EVENT_COST_QUIZ_STARTED, trackEvent } from "@/lib/analytics";
import {
  CALCULATORS,
  compareLine,
  computeCalculator,
  money,
  type CalculatorKey,
} from "@/lib/costCalculators";

const inputClass =
  "w-full min-w-0 rounded-md border border-line bg-paper px-3.5 py-2.5 text-lg text-ink placeholder:text-ink-soft/50 focus:outline-none focus:ring-2 focus:ring-navy/40 focus:border-navy transition";

const optionClass = (selected: boolean) =>
  "w-full text-left rounded-md border-2 px-4 py-3.5 text-base font-semibold transition focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-navy/40 " +
  (selected
    ? "border-navy-deep bg-navy-deep text-white"
    : "border-line bg-paper text-navy-ink hover:border-navy hover:bg-mist");

export default function CostCalculator({ calculator: key }: { calculator: CalculatorKey }) {
  const calc = CALCULATORS.find((c) => c.key === key)!;
  const [raw, setRaw] = useState<Record<string, string>>({});
  const [choice, setChoice] = useState<number | undefined>(undefined);
  const [showResult, setShowResult] = useState(false);
  const [error, setError] = useState("");
  const started = useRef(false);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const firstInputRef = useRef<HTMLInputElement>(null);
  const hasShown = useRef(false);

  useEffect(() => {
    if (showResult) headingRef.current?.focus();
    else if (hasShown.current) firstInputRef.current?.focus();
  }, [showResult]);

  function markStarted() {
    if (started.current) return;
    started.current = true;
    trackEvent(EVENT_COST_QUIZ_STARTED, { quiz: calc.key });
  }

  function parsed(): Record<string, number> | null {
    const values: Record<string, number> = {};
    for (const input of calc.inputs) {
      const text = (raw[input.id] ?? "").replace(/[$,%\s]/g, "");
      const value = Number(text);
      if (text === "" || !Number.isFinite(value)) return null;
      if (value < input.min || value > input.max) return null;
      values[input.id] = value;
    }
    return values;
  }

  function submit(event: React.FormEvent) {
    event.preventDefault();
    const values = parsed();
    if (!values) {
      setError("Please fill in every box with a number. Percentages go from 0 to 100.");
      return;
    }
    if (calc.choice && choice === undefined) {
      setError("Please choose where most of the time goes.");
      return;
    }
    setError("");
    markStarted();
    hasShown.current = true;
    setShowResult(true);
    trackEvent(EVENT_COST_QUIZ_COMPLETED, { quiz: calc.key });
  }

  const values = parsed();
  if (showResult && values) {
    const result = computeCalculator(calc.key, values, choice);
    const compare = result.compareTier ? compareLine(result.compareTier, result.monthly) : null;
    return (
      <div>
        <div className="bg-navy-deep text-white rounded-lg p-6 sm:p-8">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/60">Your number</p>
          <h2
            ref={headingRef}
            tabIndex={-1}
            className="font-display text-4xl sm:text-5xl font-bold mt-3 focus:outline-none"
          >
            {money(result.monthly)} a month
          </h2>
          <p className="text-lg text-white/85 mt-2">That is {money(result.yearly)} a year.</p>
        </div>

        <div className="border border-line rounded-lg p-5 sm:p-6 mt-5">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-navy">The math</p>
          <ul className="mt-3 space-y-2 text-ink leading-relaxed">
            {result.math.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
          <p className="text-sm text-ink-soft leading-relaxed mt-3">
            Every number above is one you entered. It is your estimate, not a promised saving.
          </p>
        </div>

        <div className="mt-8">
          <p className="text-lg text-navy-ink leading-relaxed">{result.packageLine}</p>
          {compare && <p className="text-ink-soft leading-relaxed mt-3">{compare}</p>}
          <p className="text-ink-soft leading-relaxed mt-3 max-w-xl">
            The free assessment is 30 minutes about how your business actually runs. You get a written
            recommendation naming the right starting tier, or an honest &ldquo;not yet.&rdquo;
          </p>
          <AssessmentButton
            href={result.tier ? "/contact?offer=" + result.tier.key : "/contact"}
            className="mt-5 w-full sm:w-auto"
          />
        </div>

        <div className="mt-8 flex flex-col sm:flex-row sm:flex-wrap gap-x-6 gap-y-3">
          <button
            type="button"
            onClick={() => setShowResult(false)}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy border-b border-navy/40 pb-0.5 hover:border-navy transition self-start"
          >
            <ArrowLeft className="w-4 h-4" />
            Change my numbers
          </button>
          <Link
            href={calc.guideHref}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy-deep border-b border-navy/40 pb-0.5 hover:border-navy transition self-start"
          >
            Read: {calc.guideLabel}
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={submit} noValidate className="space-y-7">
      {calc.inputs.map((input, index) => (
        <div key={input.id}>
          <label htmlFor={"calc-" + input.id} className="block font-display text-xl sm:text-2xl font-bold text-navy-ink leading-snug">
            {input.label}
          </label>
          <p id={"calc-" + input.id + "-help"} className="text-sm text-ink-soft leading-relaxed mt-1.5">
            {input.help}
          </p>
          <div className="flex items-center gap-2 mt-3 max-w-sm">
            {input.prefix && <span className="text-lg font-semibold text-navy-ink" aria-hidden="true">{input.prefix}</span>}
            <input
              ref={index === 0 ? firstInputRef : undefined}
              id={"calc-" + input.id}
              type="number"
              inputMode={input.step < 1 ? "decimal" : "numeric"}
              min={input.min}
              max={input.max}
              step={input.step}
              placeholder={input.placeholder}
              aria-describedby={"calc-" + input.id + "-help"}
              value={raw[input.id] ?? ""}
              onChange={(e) => {
                markStarted();
                setRaw({ ...raw, [input.id]: e.target.value });
              }}
              className={inputClass}
            />
            {input.suffix && <span className="text-base text-ink-soft shrink-0">{input.suffix}</span>}
          </div>
        </div>
      ))}

      {calc.choice && (
        <div>
          <p id="calc-choice" className="font-display text-xl sm:text-2xl font-bold text-navy-ink leading-snug">
            {calc.choice.label}
          </p>
          <div role="group" aria-labelledby="calc-choice" className="mt-3 grid gap-3">
            {calc.choice.options.map((option, i) => (
              <button
                key={option.label}
                type="button"
                aria-pressed={choice === i}
                onClick={() => {
                  markStarted();
                  setChoice(i);
                }}
                className={optionClass(choice === i)}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>
      )}

      {error && (
        <p role="alert" className="text-sm text-rust-deep font-semibold">
          {error}
        </p>
      )}

      <button
        type="submit"
        className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-md border-2 border-navy-deep px-5 py-3 font-semibold text-navy-deep transition hover:bg-mist focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-navy/40"
      >
        Show my number
        <ArrowRight className="w-4 h-4 shrink-0 text-rust" />
      </button>
    </form>
  );
}
