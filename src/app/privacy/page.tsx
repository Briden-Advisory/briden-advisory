import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = pageMetadata({
  title: "Privacy",
  description:
    "How Briden Advisory handles the information you share through this website: contact form enquiries, the Leak Score quiz, privacy-friendly analytics, and nothing beyond what running the site requires.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-paper text-ink">
      <Navbar />
      <main>

      <section className="border-b border-line">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-20">
          <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.18em] text-navy">
            Privacy
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-bold leading-[1.1] text-navy-ink mt-4 max-w-3xl">
            How this site handles your information.
          </h1>
          <p className="text-lg text-ink-soft leading-relaxed mt-6 max-w-2xl">
            Short version: this site collects very little, uses it only to
            reply to you and to understand how the site is being used, and
            does not sell it or share it for marketing.
          </p>
        </div>
      </section>

      <section className="max-w-3xl mx-auto px-4 sm:px-6 py-12 sm:py-16 space-y-10 text-ink-soft leading-relaxed">
        <div>
          <h2 className="font-display text-2xl font-bold text-navy-ink">What you send through the contact form</h2>
          <p className="mt-3">
            The contact form asks for your name, email address, phone
            number (optional), business name (optional), the kind of help
            you are looking for, and your message. That information is delivered to Briden Advisory by
            email and is used only to read and reply to your enquiry. It is
            not added to a marketing list, and it is not sold or rented to
            anyone.
          </p>
        </div>
        <div>
          <h2 className="font-display text-2xl font-bold text-navy-ink">The Leak Score quiz</h2>
          <p className="mt-3">
            The quiz at /quiz asks six questions and shows your score
            without asking for anything about you. When your results appear,
            your answers and score are recorded and emailed to Briden
            Advisory, with no name or email address attached. After the
            score, the quiz offers four optional questions about your
            business (kind of business, number of people, what your email
            and calendar run on, and enquiries a week) so your free
            assessment is useful; they never change your score. If you
            choose to save them, they are recorded with your answers.
          </p>
          <p className="mt-3">
            If you also give your email address and tick the box asking for
            it, we send you one email with your results and the five
            prompts, and one follow-up email a few days later, then nothing
            more. The record to Briden Advisory includes your email
            address, and it is kept as a contact with our email provider so
            your unsubscribe choice is remembered. We use it only for those
            two emails; it is not sold, rented or shared. Every one of those
            emails has an unsubscribe link that works with one click. To
            have your details deleted altogether, ask through the contact
            page. Quiz records
            are emails kept like enquiry emails, and a daily summary of
            quiz results (counts, scores and any details you left) is sent
            to Briden Advisory&rsquo;s go-to-market lead.
          </p>
        </div>
        <div>
          <h2 className="font-display text-2xl font-bold text-navy-ink">Analytics</h2>
          <p className="mt-3">
            This site uses Plausible Analytics, a privacy-friendly service,
            to count visits and see which pages are read. It also counts
            when a Book a conversation or Book your free assessment
            button is clicked and when the
            contact form is sent, and when the quiz is started, completed or its email form is sent, without recording what you wrote or
            who you are. It does not use
            cookies, so there is no cookie banner. This site does not run
            advertising trackers. The hosting provider also keeps standard
            server logs (such as IP addresses and pages requested) as part
            of running the site.
          </p>
        </div>
        <div>
          <h2 className="font-display text-2xl font-bold text-navy-ink">Who else is involved</h2>
          <p className="mt-3">
            The site is hosted on Vercel, visit counts are collected by
            Plausible Analytics, and contact form and quiz emails are sent using
            Resend. Each of those services processes information
            only as needed to provide its service. Briden Advisory does not
            share your information with anyone else, except where the law
            requires it.
          </p>
        </div>
        <div>
          <h2 className="font-display text-2xl font-bold text-navy-ink">How long it is kept</h2>
          <p className="mt-3">
            Enquiry emails are kept for as long as they are useful for
            responding to you and keeping a record of the conversation, and
            are deleted when they are no longer needed.
          </p>
        </div>
        <div>
          <h2 className="font-display text-2xl font-bold text-navy-ink">Questions</h2>
          <p className="mt-3">
            If you have a question about your information, or you would like
            a message you sent through this site to be deleted, use the
            contact page and ask. Every request gets a personal reply.
          </p>
        </div>
        <p className="text-sm text-ink-soft">
          Last updated December 2026. If this policy changes in a way that
          affects how your information is handled, the updated version will
          be posted on this page.
        </p>
      </section>

      </main>
      <Footer />
    </div>
  );
}
