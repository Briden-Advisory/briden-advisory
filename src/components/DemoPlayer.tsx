"use client";

// One reusable, scripted demo. No live AI and no network calls: it plays
// the frames in src/lib/demos.ts. Playback model (Chris, Dec 10 2026):
// the visitor presses Start once, then the assistant's steps play
// themselves, with the work shown happening (drafts type out, messages
// arrive one by one, an "assistant at work" line names what it is doing).
// The demo waits only at the owner's own moments, the approval gate and
// the "job done" tap, so the visitor's tap count is exactly the count the
// demo's copy claims (One Front Door: two taps). A live tally shows the
// split: your taps versus AI steps done. Back pauses playback; Resume
// and Restart are real buttons; keyboard users can tab to the tap
// buttons, and Left/Right arrows move between steps while focus is
// inside the demo (Right only skips an auto step, never a tap). Screen
// changes are announced through an aria-live region, and all animation
// is skipped under prefers-reduced-motion. Reaching the last screen
// sends one Plausible event.
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, Check, Mail, MessageSquare, MousePointerClick, Pause, Play, RotateCcw, Star, Globe, CreditCard, Sparkles } from "lucide-react";
import { EVENT_DEMO_COMPLETED, trackEvent } from "@/lib/analytics";
import { DEMO_DISCLAIMER, DEMO_LABEL, type Demo, type DemoFrame, type DemoStep } from "@/lib/demos";

const btn =
  "inline-flex items-center justify-center gap-2 rounded-md px-4 min-h-11 font-semibold text-sm sm:text-base transition focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-rust focus-visible:ring-offset-2 disabled:opacity-40 disabled:cursor-not-allowed";
const btnPlain = `${btn} border border-line bg-paper text-navy-ink hover:bg-mist`;
const btnPrimary = `${btn} bg-navy text-white hover:bg-navy-deep`;
const btnGreen = `${btn} bg-green-600 text-white hover:bg-green-700`;

/** The text the assistant "types out" on this step, if any. */
function typeTarget(step: DemoStep): string | null {
  const f = step.frame;
  if (f.kind === "email" && f.tag?.startsWith("Draft")) return f.body.join("\n");
  if (f.kind === "review" && f.reply) return f.reply;
  return null;
}

/** Total chat messages across a text frame's threads. */
function messageCount(step: DemoStep): number {
  const f = step.frame;
  if (f.kind !== "text") return 0;
  return f.threads.reduce((n, th) => n + th.messages.length, 0);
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
  frame,
  onAdvance,
  typed,
  typing,
  visible,
}: {
  frame: DemoFrame;
  onAdvance: () => void;
  /** Characters of the type target to show; null means show it in full. */
  typed: number | null;
  /** True while the assistant is still typing this frame's draft. */
  typing: boolean;
  /** Chat messages to show on a text frame; null means all of them. */
  visible: number | null;
}) {
  switch (frame.kind) {
    case "email": {
      const isDraft = frame.tag?.startsWith("Draft");
      const full = frame.body.join("\n");
      const shown = isDraft && typed !== null ? full.slice(0, typed) : full;
      return (
        <Chrome icon={<Mail className="w-4 h-4" />} label={frame.tag ?? "Email"}>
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
    case "text": {
      let remaining = visible ?? Number.POSITIVE_INFINITY;
      return (
        <div className="space-y-3">
          {frame.threads.map((thread) => {
            const msgs = thread.messages.slice(0, Math.max(0, remaining));
            remaining -= thread.messages.length;
            if (msgs.length === 0) return null;
            return (
              <Chrome key={thread.label} icon={<MessageSquare className="w-4 h-4" />} label={`Text thread: ${thread.label}`}>
                <div className="space-y-2">
                  {msgs.map((m) => (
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
              </Chrome>
            );
          })}
        </div>
      );
    }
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
            <p className="mt-3 inline-flex items-center gap-2 rounded-md bg-navy/10 border border-navy/30 px-4 min-h-11 font-semibold text-sm sm:text-base text-navy-ink">
              <Check className="w-4 h-4" aria-hidden="true" />
              {frame.action}: {frame.selected}
            </p>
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
    case "review": {
      const shown = frame.reply && typed !== null ? frame.reply.slice(0, typed) : frame.reply;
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
            <p className="mt-3 border-l-4 border-navy pl-3 text-ink-soft leading-relaxed">{shown}</p>
          )}
        </Chrome>
      );
    }
    case "approve":
      return (
        <PhoneFrame label="Approval · Owner’s phone">
          <p className="font-bold text-navy-ink">{frame.prompt}</p>
          <ul className="mt-2 space-y-1 text-ink-soft">
            {frame.preview.map((p) => <li key={p}>{p}</li>)}
          </ul>
          <button type="button" onClick={onAdvance} className={`${btnGreen} mt-4 w-full px-6`}>
            <Check className="w-4 h-4" aria-hidden="true" />
            {frame.button}
          </button>
          <p className="text-xs text-ink-soft mt-2">This one waits for you. Nothing is sent until the owner approves it.</p>
        </PhoneFrame>
      );
    case "action":
      return (
        <PhoneFrame label="Owner’s phone">
          <p className="font-bold text-navy-ink">{frame.prompt}</p>
          <button type="button" onClick={onAdvance} className={`${btnGreen} mt-4 w-full px-6`}>
            <Check className="w-4 h-4" aria-hidden="true" />
            {frame.button}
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

export default function DemoPlayer({ demo }: { demo: Demo }) {
  const [started, setStarted] = useState(false);
  const [paused, setPaused] = useState(false);
  const [index, setIndex] = useState(0);
  const [typed, setTyped] = useState<number | null>(null);
  const [visible, setVisible] = useState<number | null>(null);
  const [animDone, setAnimDone] = useState(true);
  const completed = useRef(false);
  const [reduced] = useState(
    () => typeof window !== "undefined" && typeof window.matchMedia === "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );

  const total = demo.steps.length;
  const step = demo.steps[index];
  const last = index === total - 1;

  const tapsSoFar = demo.steps.slice(0, index).filter((s) => s.mode === "tap").length;
  const aiSoFar = demo.steps.slice(0, index).reduce((n, s) => n + (s.ai ?? 0), 0);

  useEffect(() => {
    if (started && last && !completed.current) {
      completed.current = true;
      trackEvent(EVENT_DEMO_COMPLETED, { demo: demo.id });
    }
  }, [started, last, demo.id]);

  // Run this step's animation: type the draft, stagger the messages.
  useEffect(() => {
    if (!started) {
      setTyped(null);
      setVisible(null);
      setAnimDone(true);
      return;
    }
    const target = typeTarget(step);
    const msgs = messageCount(step);
    if (reduced || (!target && msgs === 0)) {
      setTyped(null);
      setVisible(null);
      setAnimDone(true);
      return;
    }
    setAnimDone(false);
    let chars = 0;
    let shownMsgs = msgs > 0 ? 1 : 0;
    setTyped(target ? 0 : null);
    setVisible(msgs > 0 ? shownMsgs : null);
    const perTick = target ? Math.max(1, Math.ceil(target.length / 100)) : 0;
    const typeTimer = target
      ? window.setInterval(() => {
          chars += perTick;
          if (chars >= (target?.length ?? 0)) {
            setTyped(null);
            window.clearInterval(typeTimer);
            if (msgs === 0) setAnimDone(true);
          } else {
            setTyped(chars);
          }
        }, 30)
      : undefined;
    const msgTimer = msgs > 0
      ? window.setInterval(() => {
          shownMsgs += 1;
          if (shownMsgs >= msgs) {
            setVisible(null);
            window.clearInterval(msgTimer);
            if (!target) setAnimDone(true);
          } else {
            setVisible(shownMsgs);
          }
        }, 1100)
      : undefined;
    // A step with both typing and messages would finish when both are
    // done; the demos never combine the two, so the active timer rules.
    return () => {
      if (typeTimer) window.clearInterval(typeTimer);
      if (msgTimer) window.clearInterval(msgTimer);
    };
  }, [index, started, step, reduced]);

  // Auto steps advance themselves once their animation has played.
  useEffect(() => {
    if (!started || paused || !animDone || step.mode !== "auto" || last) return;
    const t = window.setTimeout(() => setIndex((i) => Math.min(i + 1, total - 1)), step.dwell ?? 2600);
    return () => window.clearTimeout(t);
  }, [started, paused, animDone, step, last, total]);

  const next = () => setIndex((i) => Math.min(i + 1, total - 1));
  const back = () => {
    setPaused(true);
    setIndex((i) => Math.max(i - 1, 0));
  };
  const restart = () => {
    completed.current = false;
    setPaused(false);
    setStarted(true);
    setIndex(0);
  };
  const start = () => {
    completed.current = false;
    setPaused(false);
    setStarted(true);
    setIndex(0);
  };

  const typing = started && !animDone && typeTarget(step) !== null;

  return (
    <div
      role="group"
      aria-label={`Demo: ${demo.title}. ${DEMO_LABEL}.`}
      className="max-w-2xl"
      onKeyDown={(e) => {
        if (e.target instanceof HTMLElement && e.target.closest("a")) return;
        if (e.key === "ArrowRight" && started && step.mode === "auto" && !last) { e.preventDefault(); next(); }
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
          <MousePointerClick className="w-4 h-4 text-navy" aria-hidden="true" />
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
            <p className="text-sm font-semibold text-ink-soft">{step.when}</p>
            <p className="font-semibold text-navy-ink leading-snug mt-0.5 mb-3">{step.caption}</p>
            <Frame frame={step.frame} onAdvance={next} typed={null} typing={false} visible={null} />
          </div>
          <button type="button" onClick={start} className={`${btnPrimary} mt-4 px-6`}>
            <Play className="w-4 h-4" aria-hidden="true" />
            Start the demo
          </button>
          <p className="text-sm text-ink-soft mt-2">
            It plays itself. You only tap where the owner would: the approvals.
          </p>
        </div>
      ) : (
        <>
          <div aria-live="polite" aria-atomic="true" className="mt-3 min-h-[19rem] sm:min-h-[17rem]">
            <div key={index} className="demo-frame-in">
              <p className="text-sm font-semibold text-ink-soft">{step.when}</p>
              <p className="font-semibold text-navy-ink leading-snug mt-0.5 mb-3">{step.caption}</p>
              <Frame frame={step.frame} onAdvance={next} typed={typed} typing={typing} visible={visible} />
            </div>
          </div>

          {step.mode === "auto" && step.activity && !last && (
            <p className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-navy" aria-hidden="true">
              <Sparkles className={`w-4 h-4 ${paused ? "" : "animate-pulse"}`} />
              {step.activity}
              {paused ? " (paused)" : ""}
            </p>
          )}

          <div className="flex flex-wrap items-center gap-2 mt-4">
            <button type="button" onClick={back} disabled={index === 0} className={btnPlain}>
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              Back
            </button>
            {paused && !last && step.mode === "auto" && (
              <button type="button" onClick={() => setPaused(false)} className={btnPrimary}>
                <Play className="w-4 h-4" aria-hidden="true" />
                Resume
              </button>
            )}
            {!paused && !last && step.mode === "auto" && (
              <button type="button" onClick={() => setPaused(true)} className={btnPlain}>
                <Pause className="w-4 h-4" aria-hidden="true" />
                Pause
              </button>
            )}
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
        </>
      )}
      <p className="text-xs text-ink-soft mt-3">{DEMO_DISCLAIMER}</p>
    </div>
  );
}
