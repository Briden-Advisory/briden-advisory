"use client";

// One reusable, scripted demo. No live AI and no network calls: it plays
// the frames in src/lib/demos.ts. Playback model (Chris, Dec 10 2026,
// revised the same day): NOTHING auto-plays. The visitor clicks through
// every step at their own pace. Each step sits in a frame labelled with
// where it happens (customer's computer or phone, owner's phone,
// owner's daily briefing, job site). AI steps are badged as AI steps and
// advance with a Next button outside the frame; owner steps have no Next
// button at all, only the green button inside the owner's phone frame
// (Approve and send, Job done), so the visitor's tap count is exactly
// the count the demo's copy claims (Fix a Leak: one tap; The Digital
// Arm and One Front Door: two taps). The customer's one action, picking
// a time, is clicked inside the customer frame. A live tally at the top
// shows your taps versus AI steps done. The outcome screen reviews
// every step, colour-coded by who did it, with the totals. Back and
// Restart are real buttons; arrow keys move only through Next steps and
// never bypass an owner tap. Draft text still types out within its step
// (it never advances the step), and all animation is skipped under
// prefers-reduced-motion. Screen changes are announced through an
// aria-live region. Reaching the last screen sends one Plausible event.
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Check, CreditCard, Mail, MessageSquare, MousePointerClick, Play, RotateCcw, Sparkles } from "lucide-react";
import { EVENT_DEMO_COMPLETED, trackEvent } from "@/lib/analytics";
import { DEMO_DISCLAIMER, DEMO_LABEL, type Demo, type DemoActor, type DemoFrame, type DemoStep } from "@/lib/demos";

const btn =
  "inline-flex items-center justify-center gap-2 rounded-md px-4 min-h-11 font-semibold text-sm sm:text-base transition focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-rust focus-visible:ring-offset-2 disabled:opacity-40 disabled:cursor-not-allowed";
const btnPlain = `${btn} border border-line bg-paper text-navy-ink hover:bg-mist`;
const btnPrimary = `${btn} bg-navy text-white hover:bg-navy-deep`;
const btnGreen = `${btn} bg-green-600 text-white hover:bg-green-700`;

const ACTOR_BADGE: Record<DemoActor, { label: string; className: string }> = {
  ai: { label: "AI step", className: "bg-navy text-white" },
  owner: { label: "Your step", className: "bg-green-600 text-white" },
  customer: { label: "Customer step", className: "bg-mist text-navy-ink border border-line" },
};

const ACTOR_ROW: Record<DemoActor, { label: string; className: string; badge: string }> = {
  ai: { label: "AI", className: "border-navy/40 bg-navy/5", badge: "bg-navy text-white" },
  owner: { label: "You", className: "border-green-600/50 bg-green-600/10", badge: "bg-green-600 text-white" },
  customer: { label: "Customer", className: "border-line bg-paper", badge: "bg-mist text-navy-ink border border-line" },
};

/** The text the assistant "types out" on this step, if any. */
function typeTarget(step: DemoStep): string | null {
  const f = step.frame;
  if (f.kind === "email" && f.tag?.startsWith("Draft")) return f.body.join("\n");
  return null;
}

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

function PhoneFrame({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="mx-auto max-w-[22rem] rounded-[2rem] border-2 border-navy-ink/60 bg-paper shadow-md overflow-hidden">
      <div className="bg-navy-deep px-4 py-2 flex items-center justify-between gap-3">
        <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-white/70">{label}</span>
        <span className="h-1.5 w-10 rounded-full bg-white/30" aria-hidden="true" />
      </div>
      <div className="p-4 sm:p-5">{children}</div>
    </div>
  );
}

function Frame({
  step,
  onAdvance,
  typed,
  typing,
}: {
  step: DemoStep;
  onAdvance: () => void;
  /** Characters of the type target to show; null means show it in full. */
  typed: number | null;
  /** True while the assistant is still typing this frame's draft. */
  typing: boolean;
}) {
  const frame = step.frame;
  const label = step.context;
  switch (frame.kind) {
    case "email": {
      const isDraft = frame.tag?.startsWith("Draft");
      const full = frame.body.join("\n");
      const shown = isDraft && typed !== null ? full.slice(0, typed) : full;
      return (
        <Chrome icon={<Mail className="w-4 h-4" />} label={`${label} · ${frame.tag ?? "Email"}`}>
          <dl className="text-sm text-ink-soft space-y-0.5">
            <div className="flex gap-2"><dt className="font-semibold">From</dt><dd>{frame.from}</dd></div>
            <div className="flex gap-2"><dt className="font-semibold">To</dt><dd>{frame.to}</dd></div>
          </dl>
          <p className="font-bold text-navy-ink mt-3">{frame.subject}</p>
          <div className="mt-2 space-y-2 text-ink leading-relaxed">
            {shown.split("\n").map((line, i) => <p key={i}>{line}</p>)}
          </div>
          {isDraft && typing && (
            <p className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-navy" aria-hidden="true">
              <Sparkles className="w-4 h-4 animate-pulse" />
              The assistant is drafting
              <span className="tracking-widest">…</span>
            </p>
          )}
        </Chrome>
      );
    }
    case "text":
      return (
        <PhoneFrame label={label}>
          <div className="space-y-2">
            {frame.messages.map((m) => (
              <p
                key={m.text}
                className={`demo-frame-in max-w-[85%] rounded-2xl px-3.5 py-2 text-[0.95rem] leading-snug ${
                  m.from === "us" ? "bg-navy text-white ml-auto rounded-br-sm" : "bg-mist text-ink rounded-bl-sm"
                }`}
              >
                {m.text}
              </p>
            ))}
          </div>
        </PhoneFrame>
      );
    case "booking":
      return (
        <Chrome icon={<MousePointerClick className="w-4 h-4" />} label={label}>
          <p className="font-display text-xl font-bold text-navy-ink">{frame.heading}</p>
          {frame.lines.map((l) => <p key={l} className="text-ink-soft mt-1">{l}</p>)}
          <div className="mt-4 grid gap-2">
            {frame.options.map((o) => (
              <button
                key={o}
                type="button"
                onClick={onAdvance}
                className={`${btnPrimary} w-full px-4`}
                aria-label={`Book ${o}`}
              >
                {o}
              </button>
            ))}
          </div>
          <p className="text-xs text-ink-soft mt-3">You are Jordan here. Picking a time is the customer's tap.</p>
        </Chrome>
      );
    case "briefing":
      return (
        <PhoneFrame label={label}>
          <ul className="space-y-2 text-ink leading-relaxed">
            {frame.lines.map((l) => <li key={l}>{l}</li>)}
          </ul>
        </PhoneFrame>
      );
    case "payment":
      return (
        <Chrome icon={<CreditCard className="w-4 h-4" />} label={`${label} · ${frame.title}`}>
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
    case "approve":
      return (
        <PhoneFrame label={label}>
          <p className="font-bold text-navy-ink">{frame.prompt}</p>
          <ul className="mt-2 space-y-1 text-ink-soft">
            {frame.preview.map((p) => <li key={p}>{p}</li>)}
          </ul>
          <button type="button" onClick={onAdvance} className={`${btnGreen} mt-4 w-full px-6`}>
            <Check className="w-4 h-4" aria-hidden="true" />
            {step.actionLabel ?? "Approve"}
          </button>
          <p className="text-xs text-ink-soft mt-2">This one waits for you. There is no Next button on your steps.</p>
        </PhoneFrame>
      );
    case "action":
      return (
        <PhoneFrame label={label}>
          <p className="font-bold text-navy-ink">{frame.prompt}</p>
          <button type="button" onClick={onAdvance} className={`${btnGreen} mt-4 w-full px-6`}>
            <Check className="w-4 h-4" aria-hidden="true" />
            {step.actionLabel ?? "Done"}
          </button>
          <p className="text-xs text-ink-soft mt-2">An owner moment. The demo waits for this tap.</p>
        </PhoneFrame>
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

function OutcomeReview({ demo }: { demo: Demo }) {
  const rows = demo.steps.filter((s) => s.frame.kind !== "outcome");
  const totalAi = demo.steps.reduce((n, s) => n + (s.ai ?? 0), 0);
  const totalTaps = demo.steps.filter((s) => s.actor === "owner" && s.advance === "action").length;
  return (
    <div className="mt-5">
      <p className="font-semibold text-navy-ink">Every step, in order</p>
      <ol className="mt-3 space-y-2">
        {rows.map((s, i) => {
          const row = ACTOR_ROW[s.actor];
          return (
            <li key={i} className={`flex items-start gap-3 rounded-md border px-3 py-2 ${row.className}`}>
              <span className={`shrink-0 rounded-full px-2 py-0.5 text-[11px] font-bold uppercase tracking-wide ${row.badge}`}>
                {row.label}
              </span>
              <span className="text-sm leading-snug text-ink">{s.summary}</span>
            </li>
          );
        })}
      </ol>
      <p className="mt-4 font-display text-lg font-bold text-navy-ink">
        The AI handled {totalAi} steps. You tapped {totalTaps} {totalTaps === 1 ? "time" : "times"}.
      </p>
    </div>
  );
}

export default function DemoPlayer({ demo }: { demo: Demo }) {
  const [started, setStarted] = useState(false);
  const [index, setIndex] = useState(0);
  const [typed, setTyped] = useState<number | null>(null);
  const completed = useRef(false);
  const [reduced] = useState(
    () => typeof window !== "undefined" && typeof window.matchMedia === "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );

  const total = demo.steps.length;
  const step = demo.steps[index];
  const last = index === total - 1;

  const tapsSoFar = demo.steps.slice(0, index).filter((s) => s.actor === "owner" && s.advance === "action").length;
  const aiSoFar = demo.steps.slice(0, index).reduce((n, s) => n + (s.ai ?? 0), 0);

  useEffect(() => {
    if (started && last && !completed.current) {
      completed.current = true;
      trackEvent(EVENT_DEMO_COMPLETED, { demo: demo.id });
    }
  }, [started, last, demo.id]);

  // Type the draft out within the step. Typing never advances the step;
  // the visitor moves on when they are ready.
  useEffect(() => {
    if (!started) {
      setTyped(null);
      return;
    }
    const target = typeTarget(step);
    if (reduced || !target) {
      setTyped(null);
      return;
    }
    let chars = 0;
    setTyped(0);
    const perTick = Math.max(1, Math.ceil(target.length / 100));
    const typeTimer = window.setInterval(() => {
      chars += perTick;
      if (chars >= target.length) {
        setTyped(null);
        window.clearInterval(typeTimer);
      } else {
        setTyped(chars);
      }
    }, 30);
    return () => window.clearInterval(typeTimer);
  }, [index, started, step, reduced]);

  const next = () => setIndex((i) => Math.min(i + 1, total - 1));
  const back = () => setIndex((i) => Math.max(i - 1, 0));
  const restart = () => {
    completed.current = false;
    setStarted(true);
    setIndex(0);
  };
  const start = () => {
    completed.current = false;
    setStarted(true);
    setIndex(0);
  };

  const typing = started && typed !== null && typeTarget(step) !== null;
  const badge = ACTOR_BADGE[step.actor];

  return (
    <div
      role="group"
      aria-label={`Demo: ${demo.title}. ${DEMO_LABEL}.`}
      className="max-w-2xl"
      onKeyDown={(e) => {
        if (e.target instanceof HTMLElement && e.target.closest("a")) return;
        if (e.key === "ArrowRight" && started && step.advance === "next" && !last) { e.preventDefault(); next(); }
        if (e.key === "ArrowLeft" && started && index > 0) { e.preventDefault(); back(); }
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
      <p className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-2 text-sm text-ink-soft">
        <span className="inline-flex items-center gap-1.5">
          <MousePointerClick className="w-4 h-4 text-green-700" aria-hidden="true" />
          Your taps: <strong className="text-navy-ink">{tapsSoFar}</strong>
        </span>
        <span className="inline-flex items-center gap-1.5">
          <Sparkles className="w-4 h-4 text-navy" aria-hidden="true" />
          AI steps done: <strong className="text-navy-ink">{aiSoFar}</strong>
        </span>
      </p>

      {!started ? (
        <div className="mt-4">
          <div aria-live="polite" aria-atomic="true" className="min-h-[19rem] sm:min-h-[17rem]">
            <div className="flex flex-wrap items-center gap-2">
              <p className="text-sm font-semibold text-ink-soft">{step.when}</p>
              <span className={`rounded-full px-2 py-0.5 text-[11px] font-bold uppercase tracking-wide ${badge.className}`}>{badge.label}</span>
            </div>
            <p className="font-semibold text-navy-ink leading-snug mt-0.5 mb-3">{step.caption}</p>
            <Frame step={step} onAdvance={next} typed={null} typing={false} />
          </div>
          <button type="button" onClick={start} className={`${btnPrimary} mt-4 px-6`}>
            <Play className="w-4 h-4" aria-hidden="true" />
            Start the demo
          </button>
          <p className="text-sm text-ink-soft mt-2">
            You click through at your own pace; nothing moves on its own. You tap only where the owner would.
          </p>
        </div>
      ) : (
        <>
          <div aria-live="polite" aria-atomic="true" className="mt-3 min-h-[19rem] sm:min-h-[17rem]">
            <div key={index} className="demo-frame-in">
              <div className="flex flex-wrap items-center gap-2">
                <p className="text-sm font-semibold text-ink-soft">{step.when}</p>
                <span className={`rounded-full px-2 py-0.5 text-[11px] font-bold uppercase tracking-wide ${badge.className}`}>{badge.label}</span>
              </div>
              <p className="font-semibold text-navy-ink leading-snug mt-0.5 mb-3">{step.caption}</p>
              {step.actor === "ai" && step.activity && (
                <p className="mb-3 inline-flex items-center gap-1.5 text-sm font-semibold text-navy">
                  <Sparkles className="w-4 h-4" aria-hidden="true" />
                  Assistant at work: {step.activity}
                </p>
              )}
              <Frame step={step} onAdvance={next} typed={typed} typing={typing} />
              {last && <OutcomeReview demo={demo} />}
            </div>
          </div>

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
            ) : step.advance === "next" ? (
              <button type="button" onClick={next} className={btnPrimary}>
                {step.actor === "ai" ? "Next · the AI did this step" : "Next"}
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            ) : (
              <span className="text-sm font-semibold text-ink-soft">
                {step.actor === "owner"
                  ? "Your move: tap the green button in the phone above."
                  : "Your move: pick a time in the frame above."}
              </span>
            )}
            {!last && index > 0 && (
              <button type="button" onClick={restart} className={`${btnPlain} ml-auto`}>
                <RotateCcw className="w-4 h-4" aria-hidden="true" />
                Restart
              </button>
            )}
          </div>
        </>
      )}
      <p className="text-xs text-ink-soft mt-3">{DEMO_DISCLAIMER}</p>
    </div>
  );
}
