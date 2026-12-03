import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ContactForm from "@/components/ContactForm";
import { MapPin, MessagesSquare, ClipboardList, Handshake } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Briden Advisory, Chris Briden's Vaughan-based consulting practice for small and medium businesses across the Greater Toronto Area. Practical AI, lead generation, sales process and strategy help.",
  alternates: { canonical: "https://bridenadvisory.com/contact" },
};

const NEXT_STEPS = [
  {
    icon: MessagesSquare,
    title: "You send a note",
    desc: "A few lines about your business and where things feel stuck. The form on this page is all it takes.",
  },
  {
    icon: ClipboardList,
    title: "I reply personally",
    desc: "Every enquiry gets a personal reply with an honest first read: whether I can help, and what I would look at first.",
  },
  {
    icon: Handshake,
    title: "We scope it together",
    desc: "If it is a fit, we agree on a shape: advisory, a defined project, or ongoing support, with a clear outcome and a clear price before any work starts.",
  },
];

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-paper text-ink">
      <Navbar />

      <section className="border-b border-line">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-20">
          <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.18em] text-navy">
            Contact
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-bold leading-[1.1] text-navy-ink mt-4 max-w-3xl">
            Tell me what is not working.
          </h1>
          <p className="text-lg text-ink-soft leading-relaxed mt-6 max-w-2xl">
            Leads dried up, follow-up slipping, every sale running through
            you, staff buried in manual work: whatever it is, start with a
            few lines. There is no pitch on the other side of this form.
          </p>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-16 grid lg:grid-cols-[1.5fr_1fr] gap-12">
        <ContactForm />

        <aside className="space-y-8">
          <div>
            <h2 className="flex items-center gap-2 font-display text-xl font-bold text-navy-ink">
              <MapPin className="w-5 h-5 text-navy" />
              Where I work
            </h2>
            <p className="text-ink-soft leading-relaxed mt-3">
              Based in Vaughan, Ontario, and serving small and medium
              businesses across the Greater Toronto Area. Most advisory and
              project work runs fine over video calls; for ongoing support I
              am on site where it helps.
            </p>
          </div>
          <div>
            <h2 className="font-display text-xl font-bold text-navy-ink">What happens next</h2>
            <div className="mt-4 space-y-5">
              {NEXT_STEPS.map((step) => {
                const Icon = step.icon;
                return (
                  <div key={step.title} className="flex gap-3.5">
                    <Icon className="w-5 h-5 text-navy shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-navy-deep">{step.title}</p>
                      <p className="text-sm text-ink-soft leading-relaxed mt-1">{step.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
          <div className="bg-mist border border-line rounded-lg p-5">
            <h2 className="font-display text-lg font-bold text-navy-ink">Engagement shapes</h2>
            <ul className="text-sm text-ink-soft leading-relaxed mt-2.5 space-y-1.5 list-disc list-inside">
              <li>Advisory: ongoing counsel on a regular rhythm</li>
              <li>Project-based: a defined outcome for a defined price</li>
              <li>Fractional: embedded support, set days each week or month</li>
            </ul>
          </div>
        </aside>
      </section>

      <Footer />
    </div>
  );
}
