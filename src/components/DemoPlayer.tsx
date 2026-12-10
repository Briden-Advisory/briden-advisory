"use client";

// One reusable, scripted click-through demo. No live AI and no network
// calls: it steps through the frames in src/lib/demos.ts. There is no
// generic Next button (Chris, Dec 10 2026): the visitor advances by
// clicking the in-scenario action itself, such as "Send the email" or
// "Book Thursday 10:00 AM", either inside the frame (approve, action and
// web frames carry their own button) or on the action button under it.
// Back and Restart are real buttons (keyboard accessible, Left/Right
// arrows work while focus is inside the demo), screen changes are
// announced through an aria-live region, and the fade is skipped under
// prefers-reduced-motion (see globals.css). Reaching the last screen
// sends one Plausible event.
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Check, Mail, MessageSquare, RotateCcw, Star, Globe, CreditCard } from "lucide-react";
import { EVENT_DEMO_COMPLETED, trackEvent } from "@/lib/analytics";
import { DEMO_DISCLAIMER, DEMO_LABEL, type Demo, type DemoFrame } from "@/lib/demos";

const btn =
  "inline-flex items-center justify-center gap-2 rounded-md px-4 min-h-11 font-semibold text-sm sm:text-base transition focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-rust focus-visible:ring-offset-2 disabled:opacity-40 disabled:cursor-not-allowed";
const btnPlain = `${btn} border border-line bg-paper text-navy-ink hover:bg-mist`;
const btnPrimary = `${btn} bg-navy text-white hover:bg-navy-deep`;

function Chrome({ icon, label, children }: { icon: React.ReactNode; label: string; children: React.ReactNode }) {
  return (
    <div className="border border-line rounded-lg bg-paper shadow-sm overflow-hidden">
      <div className="flex items-center gap-2 bg-mist border-b border-line px-3 py-2 text-xs font-semibold text-ink-soft">
        <span aria-hidden="true" className="text-navy">{icon}</span>
        <span className="truncate">{label}</span>
      </div>
      <div className="p-4 sm:p-5">{children}</div>
    </div>
  );
}

function Frame({ frame, onAdvance }: { frame: DemoFrame; onAdvance: () => void }) {
  switch (frame.kind) {
    case "email":
      return (
        <Chrome icon={<Mail className="w-4 h-4" />} label={frame.tag ?? "Email"}>
          <dl className="text-sm text-ink-soft space-y-0.5">
            <div className="flex gap-2"><dt className="font-semibold">From</dt><dd>{frame.from}</dd></div>
            <div className="flex gap-2"><dt className="font-semibold">To</dt><dd>{frame.to}</dd></div>
          </dl>
          <p className="font-bold text-navy-ink mt-3">{frame.subject}</p>
          <div className="mt-2 space-y-2 text-ink leading-relaxed">
            {frame.body.map((line) => <p key={line}>{line}</p>)}
          </div>
        </Chrome>
      );
    case "text":
      return (
        <div className="space-y-3">
          {frame.threads.map((thread) => (
            <Chrome key={thread.label} icon={<MessageSquare className="w-4 h-4" />} label={`Text thread: ${thread.label}`}>
              <div className="space-y-2">
                {thread.messages.map((m) => (
                  <p
                    key={m.text}
                    className={`max-w-[85%] rounded-2xl px-3.5 py-2 text-[0.95rem] leading-snug ${
                      m.from === "us" ? "bg-navy text-white ml-auto rounded-br-sm" : "bg-mist text-ink rounded-bl-sm"
                    }`}
                  >
                    {m.text}
                  </p>
                ))}
              </div>
            </Chrome>
          ))}
        </div>
      );
    case "web":
      return (
        <Chrome icon={<Globe className="w-4 h-4" />} label={`Website: ${frame.url}`}>
          <p className="font-display text-xl font-bold text-navy-ink">{frame.heading}</p>
          {frame.lines.map((l) => <p key={l} className="text-ink-soft mt-1">{l}</p>)}
          {frame.options && (
            <ul className="mt-3 grid sm:grid-cols-3 gap-2">
              {frame.options.map((o) => (
                <li
                  key={o}
                  className={`rounded-md border px-3 py-2 text-sm text-center ${
                    o === frame.selected ? "border-navy bg-navy/10 font-semibold text-navy-ink" : "border-line text-ink-soft"
                  }`}
                >
                  {o}
                </li>
              ))}
            </ul>
          )}
          {frame.action && (
            <button type="button" onClick={onAdvance} className={`${btnPrimary} mt-3 px-5`}>
              {frame.action}
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          )}
        </Chrome>
      );
    case "payment":
      return (
        <Chrome icon={<CreditCard className="w-4 h-4" />} label={frame.title}>
          <dl className="space-y-1.5">
            {frame.lines.map((l) => (
              <div key={l.label} className="flex justify-between gap-4 border-b border-line pb-1.5 last:border-0">
                <dt className="text-ink-soft">{l.label}</dt>
                <dd className="font-semibold text-navy-ink">{l.value}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-mist border border-line px-3 py-1 text-sm font-semibold text-navy-ink">
            <Check className="w-4 h-4" aria-hidden="true" />
            {frame.status}
          </p>
        </Chrome>
      );
    case "review":
      return (
        <Chrome icon={<Star className="w-4 h-4" />} label="Google review">
          <p className="text-sm font-semibold text-navy-ink">{frame.author}</p>
          <p className="flex gap-0.5 mt-1 text-rust" role="img" aria-label={`${frame.stars} out of 5 stars`}>
            {Array.from({ length: frame.stars }).map((_, i) => (
              <Star key={i} className="w-5 h-5 fill-current" aria-hidden="true" />
            ))}
          </p>
          <p className="mt-2 text-ink leading-relaxed">{frame.text}</p>
          {frame.reply && (
            <p className="mt-3 border-l-4 border-navy pl-3 text-ink-soft leading-relaxed">{frame.reply}</p>
          )}
        </Chrome>
      );
    case "approve":
      return (
        <Chrome icon={<Check className="w-4 h-4" />} label="Approval, on the owner’s phone">
          <p className="font-bold text-navy-ink">{frame.prompt}</p>
          <ul className="mt-2 space-y-1 text-ink-soft">
            {frame.preview.map((p) => <li key={p}>{p}</li>)}
          </ul>
          <button type="button" onClick={onAdvance} className={`${btnPrimary} mt-4 w-full sm:w-auto px-6`}>
            <Check className="w-4 h-4" aria-hidden="true" />
            {frame.button}
          </button>
        </Chrome>
      );
    case "action":
      return (
        <Chrome icon={<Check className="w-4 h-4" />} label="Owner’s phone">
          <p className="font-bold text-navy-ink">{frame.prompt}</p>
          <button type="button" onClick={onAdvance} className={`${btnPrimary} mt-4 w-full sm:w-auto px-6`}>
            <Check className="w-4 h-4" aria-hidden="true" />
            {frame.button}
          </button>
        </Chrome>
      );
    case "outcome":
      return (
        <div className="rounded-lg bg-navy-deep text-white p-5 sm:p-7">
          {frame.closing && <p className="font-display text-xl sm:text-2xl font-bold leading-snug">{frame.closing}</p>}
          <p className={`leading-relaxed ${frame.closing ? "mt-4 text-white/85" : "font-display text-xl sm:text-2xl font-bold"}`}>
            {frame.text}
          </p>
        </div>
      );
  }
}

export default function DemoPlayer({ demo }: { demo: Demo }) {
  const [index, setIndex] = useState(0);
  const completed = useRef(false);
  const total = demo.steps.length;
  const step = demo.steps[index];
  const last = index === total - 1;

  useEffect(() => {
    if (last && !completed.current) {
      completed.current = true;
      trackEvent(EVENT_DEMO_COMPLETED, { demo: demo.id });
    }
  }, [last, demo.id]);

  const next = () => setIndex((i) => Math.min(i + 1, total - 1));
  const back = () => setIndex((i) => Math.max(i - 1, 0));
  const restart = () => {
    completed.current = false;
    setIndex(0);
  };

  return (
    <div
      role="group"
      aria-label={`Demo: ${demo.title}. ${DEMO_LABEL}.`}
      className="max-w-2xl"
      onKeyDown={(e) => {
        if (e.target instanceof HTMLElement && e.target.closest("a")) return;
        if (e.key === "ArrowRight") { e.preventDefault(); next(); }
        if (e.key === "ArrowLeft") { e.preventDefault(); back(); }
      }}
    >
      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-rust-deep">{DEMO_LABEL}</p>
      <div className="flex items-center justify-between gap-3 mt-3">
        <p className="text-sm font-semibold text-navy-ink">
          Step {index + 1} of {total}
        </p>
        <ol className="flex gap-1.5" aria-hidden="true">
          {demo.steps.map((s, i) => (
            <li key={i} className={`h-2 rounded-full transition-all ${i === index ? "w-6 bg-navy" : i < index ? "w-2 bg-navy/60" : "w-2 bg-line"}`} />
          ))}
        </ol>
      </div>

      <div aria-live="polite" aria-atomic="true" className="mt-3 min-h-[19rem] sm:min-h-[17rem]">
        <div key={index} className="demo-frame-in">
          <p className="text-sm font-semibold text-ink-soft">{step.when}</p>
          <p className="font-semibold text-navy-ink leading-snug mt-0.5 mb-3">{step.caption}</p>
          <Frame frame={step.frame} onAdvance={next} />
        </div>
      </div>

      {!last && step.advance && (
        <button type="button" onClick={next} className={`${btnPrimary} mt-4 px-6`}>
          {step.advance}
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </button>
      )}
      <div className="flex flex-wrap items-center gap-2 mt-4">
        <button type="button" onClick={back} disabled={index === 0} className={btnPlain}>
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          Back
        </button>
        {last ? (
          <button type="button" onClick={restart} className={btnPrimary}>
            <RotateCcw className="w-4 h-4" aria-hidden="true" />
            Restart
          </button>
        ) : (
          index > 0 && (
            <button type="button" onClick={restart} className={`${btnPlain} ml-auto`}>
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
              Restart
            </button>
          )
        )}
      </div>
      <p className="text-xs text-ink-soft mt-3">{DEMO_DISCLAIMER}</p>
    </div>
  );
}
