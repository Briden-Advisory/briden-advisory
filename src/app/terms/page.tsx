import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Terms of Service — The Carry Collective",
  description:
    "The terms that govern use of The Carry Collective: content use, affiliate links, and purchases made through retailer sites.",
  alternates: { canonical: "https://jointhecarry.com/terms" },
};

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-cream text-ink">
      <Navbar />
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
        <h1 className="font-display text-3xl sm:text-4xl font-bold mb-2 text-navy-ink">
          Terms of Service
        </h1>
        <p className="text-sm text-ink/50 mb-8">Last updated: December 2, 2026</p>
        <div className="prose prose-lg max-w-none space-y-4 text-ink/80 prose-headings:font-display prose-headings:text-navy-ink prose-a:text-rust-deep">
          <p>
            Welcome to The Carry Collective. By accessing or using this site,
            you agree to be bound by these Terms of Service. Please read them
            carefully.
          </p>
          <h2>1. Acceptance of Terms</h2>
          <p>
            By using The Carry Collective, you agree to these terms. If you do
            not agree, please do not use the site.
          </p>
          <h2>2. What This Site Is</h2>
          <p>
            The Carry Collective is an editorial publication offering gear
            reviews, buyer&apos;s guides, and articles. We do not operate a
            store or marketplace, and we do not offer user accounts.
          </p>
          <h2>3. Affiliate Links and Purchases</h2>
          <p>
            Some links on this site are affiliate links, and we may earn a
            commission if you purchase through them, at no extra cost to you.
            All purchases are made directly with third-party retailers under
            their own terms. We are not responsible for retailer pricing,
            availability, shipping, or returns. Prices shown in our content
            may change after publication — the retailer&apos;s price at
            checkout governs.
          </p>
          <h2>4. Content and Intellectual Property</h2>
          <p>
            Articles, reviews, and other content on this site are the property
            of The Carry Collective unless otherwise noted. You may read and
            share links to our content; please do not reproduce articles in
            full without permission.
          </p>
          <h2>5. Accuracy and Limitation of Liability</h2>
          <p>
            We work to keep specifications, prices, and recommendations
            accurate, but gear changes and mistakes happen. Content is
            provided for general information, and to the fullest extent
            permitted by law we are not liable for decisions made based on it.
            Always verify critical specifications with the manufacturer before
            purchasing.
          </p>
          <h2>6. Changes to Terms</h2>
          <p>
            We may update these terms from time to time. Continued use of the
            site after changes constitutes acceptance of the updated terms.
          </p>
        </div>
      </div>
      <Footer />
    </div>
  );
}
