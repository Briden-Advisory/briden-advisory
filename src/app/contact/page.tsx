import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ContactForm from "@/components/ContactForm";
import BookingEmbed from "@/components/BookingEmbed";
import { MapPin } from "lucide-react";
import { TIERS } from "@/lib/tiers";

export const metadata: Metadata = pageMetadata({
  title: "Book a conversation",
  description:
    "Book a conversation with Briden Advisory. Tell me what is not working; every enquiry gets a personal reply. Serving small businesses across the GTA from Vaughan.",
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

export default function ContactPage() {
  const bookingUrl = getBookingUrl();
  return (
    <div className="min-h-screen bg-paper text-ink">
      <Navbar />
      <main>

      <section className="border-b border-line">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-20">
          <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.18em] text-navy">
            Contact
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-bold leading-[1.1] text-navy-ink mt-4 max-w-3xl">
            Book a conversation. Tell me what is not working.
          </h1>
          <p className="text-lg text-ink-soft leading-relaxed mt-6 max-w-2xl">
            Leads dried up, follow-up slipping, every sale running through
            you, staff buried in manual work: whatever it is, start with a
            few lines. There is no pitch on the other side of this form.
          </p>
          <a
            href="#contact-form"
            className="inline-flex items-center mt-6 text-sm font-semibold text-navy border-b border-navy/40 pb-0.5 hover:border-navy transition"
          >
            Go to the form
          </a>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-12 sm:pt-16">
        <h2 className="font-display text-2xl sm:text-3xl font-bold text-navy-ink">What happens next</h2>
        <div className="grid md:grid-cols-3 gap-6 mt-8">
          <div className="border-t-2 border-navy pt-5">
            <p className="text-ink-soft leading-relaxed">1. I read every enquiry myself and reply within 24 hours. No assistant, no auto-responder sequence.</p>
          </div>
          <div className="border-t-2 border-navy pt-5">
            <p className="text-ink-soft leading-relaxed">2. If it sounds like a fit, we book your free assessment: a 30 to 45 minute conversation about how your business actually runs.</p>
          </div>
          <div className="border-t-2 border-navy pt-5">
            <p className="text-ink-soft leading-relaxed">3. You get a written recommendation naming the right starting tier, or an honest &quot;not yet.&quot; Prices are fixed and published. Read it, sit with it, decide. No pitch deck and no pressure.</p>
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-16 grid lg:grid-cols-[1.5fr_1fr] gap-12">
        <div id="contact-form" className="scroll-mt-24">
          {bookingUrl && <BookingEmbed bookingUrl={bookingUrl} />}
          {bookingUrl && (
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-navy-ink mb-6">
              Prefer to write instead? Send a few lines
            </h2>
          )}
          <ContactForm />
        </div>

        <aside className="space-y-8">
          <div>
            <h2 className="flex items-center gap-2 font-display text-xl font-bold text-navy-ink">
              <MapPin className="w-5 h-5 text-navy" />
              Where I work
            </h2>
            <p className="text-ink-soft leading-relaxed mt-3">
              Serving small businesses across the Greater Toronto Area,
              from my base in Vaughan, Ontario. Most of the work
              runs fine over video calls; for ongoing support I
              am on site where it helps.
            </p>
          </div>
          <div className="bg-mist border border-line rounded-lg p-5">
            <h2 className="font-display text-lg font-bold text-navy-ink">Ways to work together</h2>
            <ul className="text-sm text-ink-soft leading-relaxed mt-2.5 space-y-1.5 list-disc list-inside">
              {TIERS.map((tier) => (
                <li key={tier.key}>
                  <Link href={tier.href} className="font-semibold text-navy-deep hover:underline">
                    {tier.name}
                  </Link>
                  : {tier.price}. {tier.descriptor}
                </li>
              ))}
            </ul>
            <p className="text-sm text-ink-soft leading-relaxed mt-2.5">
              Fixed prices, in writing before work starts. The assessment is free.
            </p>
          </div>
        </aside>
      </section>

      </main>
      <Footer />
    </div>
  );
}
