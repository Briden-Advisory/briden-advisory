import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = pageMetadata({
  title: "Terms",
  description:
    "The terms for using the Briden Advisory website: general information only, no client relationship until an engagement is agreed in writing.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-paper text-ink">
      <Navbar />
      <main>

      <section className="border-b border-line">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-20">
          <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.18em] text-navy">
            Terms
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-bold leading-[1.1] text-navy-ink mt-4 max-w-3xl">
            Terms for using this website.
          </h1>
          <p className="text-lg text-ink-soft leading-relaxed mt-6 max-w-2xl">
            Plain terms for a plain website. By using this site you agree to
            what follows.
          </p>
        </div>
      </section>

      <section className="max-w-3xl mx-auto px-4 sm:px-6 py-12 sm:py-16 space-y-10 text-ink-soft leading-relaxed">
        <div>
          <h2 className="font-display text-2xl font-bold text-navy-ink">General information only</h2>
          <p className="mt-3">
            Everything on this site is general information about Briden
            Advisory and the kind of work it does. It is not professional
            advice for your specific situation, and it should not be relied
            on as a substitute for advice tailored to your business.
          </p>
        </div>
        <div>
          <h2 className="font-display text-2xl font-bold text-navy-ink">No client relationship until we agree one</h2>
          <p className="mt-3">
            Reading this site, or sending a message through the contact
            form, does not create a consulting or client relationship.
            Engagements begin only when both sides have agreed the scope,
            terms and price in writing.
          </p>
        </div>
        <div>
          <h2 className="font-display text-2xl font-bold text-navy-ink">Content and ownership</h2>
          <p className="mt-3">
            The text, design and branding on this site belong to Briden
            Advisory unless stated otherwise. You may link to pages on this
            site. Please do not copy or republish substantial parts of it
            without permission.
          </p>
        </div>
        <div>
          <h2 className="font-display text-2xl font-bold text-navy-ink">Accuracy and availability</h2>
          <p className="mt-3">
            The content is believed to be accurate when posted, but it may
            change or become out of date without notice. The site is
            provided as is, and no guarantee is made that it will always be
            available or free of errors.
          </p>
        </div>
        <div>
          <h2 className="font-display text-2xl font-bold text-navy-ink">Links to other sites</h2>
          <p className="mt-3">
            Where this site links to another website, that site is outside
            Briden Advisory's control, and Briden Advisory is not
            responsible for its content or its privacy practices.
          </p>
        </div>
        <div>
          <h2 className="font-display text-2xl font-bold text-navy-ink">Governing law</h2>
          <p className="mt-3">
            These terms are governed by the laws of the Province of Ontario
            and the laws of Canada that apply there.
          </p>
        </div>
        <p className="text-sm text-ink-soft/80">
          Last updated December 2026. These terms may be updated from time
          to time; the version posted here is the current one.
        </p>
      </section>

      </main>
      <Footer />
    </div>
  );
}
