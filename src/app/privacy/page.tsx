import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Privacy Policy — The Carry Collective",
  description:
    "How The Carry Collective handles your information: newsletter emails, analytics, and affiliate click tracking. No accounts, no data sales.",
  alternates: { canonical: "https://jointhecarry.com/privacy" },
};

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-cream text-ink">
      <Navbar />
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
        <h1 className="font-display text-3xl sm:text-4xl font-bold mb-2 text-navy-ink">
          Privacy Policy
        </h1>
        <p className="text-sm text-ink/50 mb-8">Last updated: December 2, 2026</p>
        <div className="prose prose-lg max-w-none space-y-4 text-ink/80 prose-headings:font-display prose-headings:text-navy-ink prose-a:text-rust-deep">
          <p>
            Your privacy matters to us. The Carry Collective is a content
            publication — there are no user accounts on this site — and this
            policy explains the limited information we collect and why.
          </p>
          <h2>Information We Collect</h2>
          <p>
            <strong>Newsletter email.</strong> If you subscribe to our email
            newsletter, we collect your email address so we can send it.
          </p>
          <p>
            <strong>Usage analytics.</strong> We use privacy-respecting
            analytics (including Google Analytics) to understand which
            articles people read, in aggregate. This involves cookies and
            device/browser information.
          </p>
          <p>
            <strong>Affiliate clicks.</strong> When you click an affiliate
            link, we record the click (which article and retailer) so we can
            measure which content readers find useful. We do not see what you
            buy — purchases happen on the retailer&apos;s site.
          </p>
          <h2>How We Use Your Information</h2>
          <p>
            To send the newsletter you signed up for, to understand and
            improve our content, and to measure affiliate performance. That is
            the whole list.
          </p>
          <h2>Data Sharing</h2>
          <p>
            We do not sell your personal information. We share data only with
            the service providers that run the site for us — our email
            provider, analytics provider, and hosting provider — and only as
            needed for them to do that work.
          </p>
          <h2>Data Security</h2>
          <p>
            We implement industry-standard security measures to protect your
            data. However, no method of transmission over the internet is
            100% secure.
          </p>
          <h2>Your Rights</h2>
          <p>
            You can unsubscribe from the newsletter at any time using the link
            in any email. You may also request access to, or deletion of, your
            personal information by contacting us at{" "}
            <a href="mailto:support@jointhecarry.com">
              support@jointhecarry.com
            </a>
            .
          </p>
          <h2>Contact Us</h2>
          <p>
            Questions about this policy? Email{" "}
            <a href="mailto:support@jointhecarry.com">
              support@jointhecarry.com
            </a>
            .
          </p>
        </div>
      </div>
      <Footer />
    </div>
  );
}
