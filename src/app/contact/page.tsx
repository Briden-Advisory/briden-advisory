import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ContactForm from "@/components/ContactForm";
import BookingEmbed from "@/components/BookingEmbed";

export const metadata: Metadata = pageMetadata({
  title: "Book a conversation",
  description:
    "Book a conversation with Briden Advisory. Pick a time on the calendar or send a message; every enquiry gets a personal reply. Serving small businesses across the GTA from Vaughan.",
  path: "/contact",
});

// Chris's Google Calendar appointment schedule (full URL, resolved from
// https://calendar.app.google/jemLybnFZwh8kc3W9). A public booking link.
// NEXT_PUBLIC_BOOKING_URL in Vercel overrides it; set it to "off" to hide
// the embedded booking page and show only the form.
const DEFAULT_BOOKING_URL =
  "https://calendar.google.com/calendar/appointments/schedules/AcZssZ1aHAfLAYIPkuIGIOQK51dqxkd0A01JcBAeafrOYYbetbCBepI__vpSRVnu8oefGFvh5kqUFK7F";

function getBookingUrl(): string | null {
  const value = (process.env.NEXT_PUBLIC_BOOKING_URL ?? DEFAULT_BOOKING_URL).trim();
  if (!value || value.toLowerCase() === "off") return null;
  return value;
}

// Both panels share this look so neither reads as secondary: a white card
// with a navy header bar and the rust accent line used on the site's buttons.
const PANEL_CLASS =
  "flex flex-col overflow-hidden rounded-lg border border-line bg-paper shadow-sm";
const PANEL_HEADER_CLASS =
  "bg-navy-deep text-white border-b-4 border-rust px-5 py-4 sm:px-6";

// What happens next, in three short steps. Wording reuses facts already on
// the site: the free assessment, the written recommendation, no obligation,
// and builds finished within one month of kickoff.
const NEXT_STEPS = [
  {
    title: "Free conversation",
    text: "A free 30-minute conversation by phone about how your business runs.",
  },
  {
    title: "Written recommendation",
    text: "The right starting tier, or an honest “not yet.” No obligation.",
  },
  {
    title: "Build",
    text: "If you go ahead, your build is finished within one month of kickoff.",
  },
];

export default function ContactPage() {
  const bookingUrl = getBookingUrl();
  return (
    <div className="min-h-screen bg-paper text-ink">
      <Navbar />
      <main>
        <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-8 sm:pt-12 pb-12 sm:pb-16">
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-navy-ink">
            Book a conversation
          </h1>

          <div
            className={`mt-6 grid gap-6 lg:gap-8 items-stretch ${
              bookingUrl ? "grid-cols-1 lg:grid-cols-2" : "grid-cols-1 max-w-3xl"
            }`}
          >
            {bookingUrl && (
              <div id="booking" className={`${PANEL_CLASS} scroll-mt-24`}>
                <div className={PANEL_HEADER_CLASS}>
                  <h2 className="font-display text-xl sm:text-2xl font-bold">Pick a time</h2>
                </div>
                <div className="flex flex-1 flex-col p-4 sm:p-5">
                  <BookingEmbed bookingUrl={bookingUrl} />
                </div>
              </div>
            )}

            <div id="contact-form" className={`${PANEL_CLASS} scroll-mt-24`}>
              <div className={PANEL_HEADER_CLASS}>
                <h2 className="font-display text-xl sm:text-2xl font-bold">
                  {bookingUrl ? "Or send a message" : "Send a message"}
                </h2>
              </div>
              <div className="flex flex-1 flex-col p-5 sm:p-6">
                <p className="text-sm text-ink-soft leading-relaxed mb-5">
                  I read every enquiry myself and reply within 24 hours.
                </p>
                <ContactForm />
              </div>
            </div>
          </div>
        </section>

        <section className="border-t border-line bg-mist">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-navy-ink">
              What happens next
            </h2>
            <ol className="grid gap-6 md:grid-cols-3 mt-8">
              {NEXT_STEPS.map((step, index) => (
                <li key={step.title} className="border-t-2 border-rust pt-4">
                  <p className="font-display text-lg font-bold text-navy-ink">
                    {index + 1}. {step.title}
                  </p>
                  <p className="text-ink-soft leading-relaxed mt-2">{step.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
