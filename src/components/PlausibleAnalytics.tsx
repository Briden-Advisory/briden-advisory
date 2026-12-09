"use client";

import { useEffect } from "react";
import { init } from "@plausible-analytics/tracker";
import {
  EVENT_BOOK_ASSESSMENT_CLICK,
  EVENT_BOOK_CONVERSATION_CLICK,
  LIVE_HOSTNAMES,
  markAnalyticsReady,
  trackEvent,
} from "@/lib/analytics";

// Privacy-friendly, cookieless page view analytics (Plausible).
// Runs only on the live site's own hostnames, so local development and
// preview deployments are never counted. The domain below must match the
// site as it is added in the Plausible account; until that site exists
// there, the events are simply not recorded.
const ANALYTICS_DOMAIN = "bridenadvisory.com";

let initialized = false;

// A link counts as a Book a conversation click when it is marked with
// data-cta="book-a-conversation" (every Book a conversation button, which
// now opens the external booking page in a new tab), or when it points to
// /contact and its text says "Book a conversation". Free assessment links work the same way
// with data-cta="book-free-assessment" or the text "free assessment".
type CtaKind = "conversation" | "assessment";

function ctaKind(anchor: HTMLAnchorElement): CtaKind | null {
  if (anchor.dataset.cta === "book-a-conversation") return "conversation";
  if (anchor.dataset.cta === "book-free-assessment") return "assessment";
  try {
    const url = new URL(anchor.href, window.location.href);
    if (url.origin !== window.location.origin || url.pathname !== "/contact") return null;
  } catch {
    return null;
  }
  const text = (anchor.textContent || "").toLowerCase();
  if (text.includes("book a conversation")) return "conversation";
  if (text.includes("free assessment")) return "assessment";
  return null;
}

export default function PlausibleAnalytics() {
  useEffect(() => {
    if (initialized) return;
    if (!LIVE_HOSTNAMES.includes(window.location.hostname)) return;
    initialized = true;
    init({ domain: ANALYTICS_DOMAIN });
    markAnalyticsReady();

    function handleClick(event: MouseEvent) {
      const target = event.target as Element | null;
      const anchor = target?.closest?.("a");
      const kind = anchor ? ctaKind(anchor) : null;
      if (!kind) return;
      trackEvent(
        kind === "conversation" ? EVENT_BOOK_CONVERSATION_CLICK : EVENT_BOOK_ASSESSMENT_CLICK,
        { path: window.location.pathname },
      );
    }

    // Capture phase, so the click is recorded before client-side
    // navigation changes the path.
    document.addEventListener("click", handleClick, true);
  }, []);

  return null;
}
