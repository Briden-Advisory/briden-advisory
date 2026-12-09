"use client";

import { ExternalLink } from "lucide-react";
import { trackEvent } from "@/lib/analytics";

export const EVENT_BOOKING_PAGE_CLICK = "Booking Page Click";

// Chris's short Google Calendar booking link. Opens the same booking page
// in a new tab, for anyone whose browser does not show the embedded one.
const BOOKING_PAGE_LINK = "https://calendar.app.google/jemLybnFZwh8kc3W9";

// Adds Google's ?gv=true flag, which asks for the embeddable view.
function embedSrc(url: string): string {
  try {
    const parsed = new URL(url);
    parsed.searchParams.set("gv", "true");
    return parsed.toString();
  } catch {
    return url;
  }
}

export default function BookingEmbed({ bookingUrl }: { bookingUrl: string }) {
  return (
    <div className="mb-12">
      <h2 className="font-display text-2xl sm:text-3xl font-bold text-navy-ink">
        Pick a time that suits you
      </h2>
      <div className="mt-6 overflow-hidden rounded-lg border border-line bg-paper">
        <iframe
          src={embedSrc(bookingUrl)}
          title="Book a conversation: pick a time on my calendar"
          loading="lazy"
          className="block w-full h-[720px] sm:h-[660px] lg:h-[600px] border-0"
        />
      </div>
      <a
        href={BOOKING_PAGE_LINK}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackEvent(EVENT_BOOKING_PAGE_CLICK)}
        className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-navy border-b border-navy/40 pb-0.5 hover:border-navy transition"
      >
        Open the booking page
        <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
      </a>
    </div>
  );
}
