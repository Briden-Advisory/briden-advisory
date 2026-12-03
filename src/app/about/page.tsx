import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import NewsletterBand from "@/components/NewsletterBand";

export const metadata: Metadata = {
  title: "About — The Carry Collective",
  description:
    "The Carry Collective is an independent gear publication: expert reviews and buyer's guides for EDC, bags, camping & outdoors, travel, tech carry, and rucking.",
  alternates: { canonical: "https://jointhecarry.com/about" },
};

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-cream text-ink">
      <Navbar />
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
        <h1 className="font-display text-3xl sm:text-4xl font-bold mb-6 text-navy-ink">
          About The Carry Collective
        </h1>
        <div className="prose prose-lg max-w-none space-y-4 text-ink/80 prose-headings:font-display prose-headings:text-navy-ink prose-a:text-rust-deep">
          <p>
            The Carry Collective is an independent publication about the gear
            you carry — the knife in your pocket, the pack on your back, the
            kit in your campsite, and the bag that gets you through the
            airport. We publish expert reviews, buyer&apos;s guides, and field
            notes across six beats: EDC, bags, camping &amp; outdoors, travel,
            tech carry, and rucking.
          </p>
          <p>
            There is no marketplace here, and no account to create. You land,
            you read, and if a piece of gear earns it, you click through to
            the retailer. That&apos;s the whole model.
          </p>
          <h2>How we review</h2>
          <p>
            We care about the details that decide a purchase: blade steels and
            lumen counts, fabric deniers and zipper pulls, the way a sling
            rides on mile nine. Reviews are independent and rated out of 10.
            We don&apos;t sell placements, and a product can&apos;t pay its
            way up a ranking.
          </p>
          <h2>How we keep the lights on</h2>
          <p>
            Some links on this site are affiliate links. If you buy through
            one, we may earn a small commission at no extra cost to you. It
            never changes a score — it just keeps the field notes free. Every
            article that contains affiliate links says so up front.
          </p>
          <h2>Get in touch</h2>
          <p>
            Questions, corrections, or a piece of gear you think we should
            carry-test? Write to{" "}
            <a href="mailto:support@jointhecarry.com">
              support@jointhecarry.com
            </a>
            .
          </p>
        </div>
      </div>
      <NewsletterBand />
      <Footer />
    </div>
  );
}
