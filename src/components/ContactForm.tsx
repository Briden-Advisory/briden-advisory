"use client";

import { useEffect, useState } from "react";
import { EVENT_CONTACT_FORM_SUBMITTED, trackEvent } from "@/lib/analytics";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CTA_BUTTON_CLASS } from "@/lib/ctaButton";
import { GUIDES } from "@/lib/guides";
import { DEFAULT_HELP_OPTION, HELP_OPTIONS, OFFER_OPTIONS, offerKeyForOption } from "@/lib/offers";

const inputClass =
  "w-full rounded-md border border-line bg-paper px-3.5 py-2.5 text-ink placeholder:text-ink-soft/50 focus:outline-none focus:ring-2 focus:ring-navy/40 focus:border-navy transition";

export default function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [helpWith, setHelpWith] = useState(DEFAULT_HELP_OPTION);

  // Offer pages link to /contact?offer=fix-a-leak (and so on); preselect
  // the matching option. Read on the client so the page stays static.
  useEffect(() => {
    const offer = new URLSearchParams(window.location.search).get("offer");
    if (offer && OFFER_OPTIONS[offer]) setHelpWith(OFFER_OPTIONS[offer]);
  }, []);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("sending");
    setErrorMessage("");

    const form = event.currentTarget;
    const data = new FormData(form);
    const wantsCall = data.get("wantsCall") === "yes";
    const selectedHelp = String(data.get("helpWith") || DEFAULT_HELP_OPTION);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.get("name"),
          email: data.get("email"),
          phone: data.get("phone"),
          business: data.get("business"),
          helpWith: data.get("helpWith"),
          message: data.get("message"),
          wantsCall,
        }),
      });

      if (!response.ok) {
        const payload = await response.json().catch(() => null);
        throw new Error(payload?.error || "Something went wrong sending your message.");
      }

      setStatus("sent");
      trackEvent(EVENT_CONTACT_FORM_SUBMITTED, {
        offer: offerKeyForOption(selectedHelp),
        short_call: wantsCall ? "yes" : "no",
      });
      form.reset();
    } catch (err) {
      setStatus("error");
      setErrorMessage(
        err instanceof Error ? err.message : "Something went wrong sending your message."
      );
    }
  }

  if (status === "sent") {
    return (
      <div className="border border-line rounded-lg bg-mist p-6 sm:p-8">
        <h3 className="font-display text-2xl font-bold text-navy-ink">Message sent.</h3>
        <p className="text-ink-soft leading-relaxed mt-3">
          Thanks for getting in touch. I read every enquiry personally and
          will reply to the email address you provided.
        </p>
        <p className="text-ink-soft leading-relaxed mt-5">
          While you wait, one of these free checklists may help:
        </p>
        <ul className="mt-3 space-y-2">
          {GUIDES.map((guide) => (
            <li key={guide.href}>
              <Link
                href={guide.href}
                className="font-semibold text-navy-deep border-b border-navy/40 pb-0.5 hover:border-navy transition"
              >
                {guide.title}
              </Link>
            </li>
          ))}
        </ul>
        <button
          onClick={() => setStatus("idle")}
          className="mt-5 text-sm font-semibold text-navy border-b border-navy/40 pb-0.5 hover:border-navy transition"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="name" className="block text-sm font-semibold text-navy-deep mb-1.5">
            Your name *
          </label>
          <input id="name" name="name" required autoComplete="name" className={inputClass} placeholder="Jane Smith" />
        </div>
        <div>
          <label htmlFor="email" className="block text-sm font-semibold text-navy-deep mb-1.5">
            Email *
          </label>
          <input id="email" name="email" type="email" required autoComplete="email" className={inputClass} placeholder="jane@yourbusiness.ca" />
        </div>
      </div>
      <div className="grid sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="business" className="block text-sm font-semibold text-navy-deep mb-1.5">
            Business name
          </label>
          <input id="business" name="business" autoComplete="organization" className={inputClass} placeholder="Your business" />
        </div>
        <div>
          <label htmlFor="phone" className="block text-sm font-semibold text-navy-deep mb-1.5">
            Phone (optional)
          </label>
          <input id="phone" name="phone" type="tel" autoComplete="tel" className={inputClass} />
        </div>
      </div>
      <div>
        <label htmlFor="helpWith" className="block text-sm font-semibold text-navy-deep mb-1.5">
          What do you need help with?
        </label>
        <select
          id="helpWith"
          name="helpWith"
          className={inputClass}
          value={helpWith}
          onChange={(event) => setHelpWith(event.target.value)}
        >
          {HELP_OPTIONS.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </div>
      <div>
        <label htmlFor="message" className="block text-sm font-semibold text-navy-deep mb-1.5">
          Tell me about your business and what is not working (optional)
        </label>
        <textarea
          id="message"
          name="message"
          rows={6}
          className={inputClass}
          placeholder="A few lines is plenty: what the business does, how big the team is, and where growth feels stuck."
        />
      </div>
      <div className="flex items-start gap-3">
        <input
          id="wantsCall"
          name="wantsCall"
          type="checkbox"
          value="yes"
          className="mt-1 h-4 w-4 shrink-0 rounded border-line accent-navy-deep"
        />
        <label htmlFor="wantsCall" className="text-sm text-ink leading-relaxed">
          <span className="font-semibold text-navy-deep">I would like a short call.</span>{" "}
          <span className="text-ink-soft">Optional; tick this if you would rather talk it through on a call.</span>
        </label>
      </div>
      {status === "error" && (
        <p className="text-sm font-medium text-red-700 bg-red-50 border border-red-200 rounded-md px-4 py-3">
          {errorMessage} Please try again in a moment.
        </p>
      )}
      <button
        type="submit"
        disabled={status === "sending"}
        className={`${CTA_BUTTON_CLASS} px-6 py-3 disabled:opacity-60`}
      >
        {status === "sending" ? "Sending..." : "Book a conversation"}
        <ArrowRight className="w-4 h-4 shrink-0 text-rust" />
      </button>
      <p className="text-xs text-ink-soft leading-relaxed">
        Your details go only to Chris Briden and are used only to reply to
        this enquiry. No mailing list, no sharing, no selling of data.
      </p>
    </form>
  );
}
