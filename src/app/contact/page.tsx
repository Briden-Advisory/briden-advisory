import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ContactForm from "@/components/ContactForm";
import { MapPin } from "lucide-react";

export const metadata: Metadata = pageMetadata({
  title: "Book a conversation",
  description:
    "Book a conversation with Briden Advisory. Tell me what is not working; every enquiry gets a personal reply. Serving small businesses across the GTA from Vaughan.",
  path: "/contact",
});

export default function ContactPage() {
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
            <p className="text-ink-soft leading-relaxed">2. If it sounds like a fit, we have a short call and I look at how the work flows in your business today.</p>
          </div>
          <div className="border-t-2 border-navy pt-5">
            <p className="text-ink-soft leading-relaxed">3. You get a plain-language plan: the tier that fits, the scope and price in writing, and a finish line. Read it, sit with it, decide. No pitch deck and no pressure.</p>
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-16 grid lg:grid-cols-[1.5fr_1fr] gap-12">
        <div id="contact-form" className="scroll-mt-24">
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
              <li>
                <Link href="/services/fix-a-leak" className="font-semibold text-navy-deep hover:underline">
                  Fix a Leak
                </Link>
                : a C$500 diagnostic, or one fix from C$750
              </li>
              <li>
                <Link href="/services/digital-arm" className="font-semibold text-navy-deep hover:underline">
                  The Digital Arm
                </Link>
                : built with you and managed by us; C$1,500 to build, then C$650 a month,
                month to month, or C$585 a month if you commit for 12 months
              </li>
              <li>
                <Link href="/services/one-front-door" className="font-semibold text-navy-deep hover:underline">
                  One Front Door
                </Link>
                : your whole front door, handled; C$3,500 to build, then C$1,200 a month
              </li>
            </ul>
          </div>
        </aside>
      </section>

      </main>
      <Footer />
    </div>
  );
}
