"use client";

import { ExternalLink } from "lucide-react";
import { trackEvent } from "@/lib/analytics";
import { BOOKING_PAGE_URL } from "@/lib/booking";

export const EVENT_BOOKING_PAGE_CLICK = "Booking Page Click";

// Chris's short Google Calendar booking link (shared with the Book a
// conversation buttons). Opens the same booking page in a new tab, for
// anyone whose browser does not show the embedded one.
const BOOKING_PAGE_LINK = BOOKING_PAGE_URL;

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

// The embedded Google Calendar booking page, sized to fill its panel.
export default function BookingEmbed({ bookingUrl }: { bookingUrl: string }) {
  return (
    <div className="flex flex-1 flex-col">
      <div className="flex-1 overflow-hidden rounded-md border border-line bg-paper">
        <iframe
          src={embedSrc(bookingUrl)}
          title="Book a conversation: pick a time on my calendar"
          loading="lazy"
          className="block w-full h-[680px] lg:h-full lg:min-h-[680px] border-0"
        />
      </div>
      <a
        href={BOOKING_PAGE_LINK}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackEvent(EVENT_BOOKING_PAGE_CLICK)}
        className="mt-3 inline-flex items-center gap-1.5 self-start text-sm font-semibold text-navy border-b border-navy/40 pb-0.5 hover:border-navy transition"
      >
        Open the booking page
        <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
      </a>
    </div>
  );
}
