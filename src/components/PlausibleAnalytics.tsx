"use client";

import { useEffect } from "react";
import { init } from "@plausible-analytics/tracker";

// Privacy-friendly, cookieless page view analytics (Plausible).
// Runs only on the live site's own hostnames, so local development and
// preview deployments are never counted. The domain below must match the
// site as it is added in the Plausible account; until that site exists
// there, the events are simply not recorded.
const ANALYTICS_DOMAIN = "bridenadvisory.com";
const LIVE_HOSTNAMES = ["bridenadvisory.com", "www.bridenadvisory.com"];

let initialized = false;

export default function PlausibleAnalytics() {
  useEffect(() => {
    if (initialized) return;
    if (!LIVE_HOSTNAMES.includes(window.location.hostname)) return;
    initialized = true;
    init({ domain: ANALYTICS_DOMAIN });
  }, []);

  return null;
}
