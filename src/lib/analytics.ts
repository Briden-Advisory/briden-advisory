import { track } from "@plausible-analytics/tracker";

// Custom event names as they must be added as goals in Plausible
// (Site settings, Goals, Add goal, Custom event).
export const EVENT_CONTACT_FORM_SUBMITTED = "Contact Form Submitted";
export const EVENT_BOOK_CONVERSATION_CLICK = "Book a Conversation Click";
export const EVENT_BOOK_ASSESSMENT_CLICK = "Book Free Assessment Click";
export const EVENT_QUIZ_STARTED = "Quiz Started";
export const EVENT_QUIZ_COMPLETED = "Quiz Completed";
export const EVENT_QUIZ_EMAIL_SUBMITTED = "Quiz Email Submitted";
// Fired when a visitor reaches the last screen of a demo; props: { demo }.
export const EVENT_DEMO_COMPLETED = "Demo Completed";
// Cost calculators (/calculators); props: { quiz }, one of
// "missed-calls", "admin-time" or "slow-replies".
export const EVENT_COST_QUIZ_STARTED = "Cost Quiz Started";
export const EVENT_COST_QUIZ_COMPLETED = "Cost Quiz Completed";

// Live hostnames only, so local development and preview deployments
// never send events. PlausibleAnalytics uses the same list for init().
export const LIVE_HOSTNAMES = ["bridenadvisory.com", "www.bridenadvisory.com"];

let ready = false;

export function markAnalyticsReady() {
  ready = true;
}

// Sends a cookieless Plausible custom event. Never throws: analytics must
// not get in the way of the page or the contact form.
export function trackEvent(name: string, props?: Record<string, string>) {
  if (!ready || typeof window === "undefined") return;
  try {
    track(name, props ? { props } : {});
  } catch {
    // Ignore analytics failures.
  }
}
