# Proposed quiz follow-up email (DRAFT, for Bertram's review)

Status (updated Dec 10): **sending mechanism built, copy held.** Bertram is writing the final copy for both the delivery email and this follow-up. When it lands, it goes into `FOLLOW_UP_COPY` in `src/lib/quizFollowUp.ts` and this draft is reconciled with it (or retired). Until then `FOLLOW_UP_COPY` is `null` and the follow-up cron (`/api/quiz/follow-up`, daily) sends nothing. The copy below is Jackie's original proposal, kept for that reconciliation.

How the mechanism works: when someone asks for the prompt pack, their address is saved as a Resend contact in the "Leak Score quiz: prompt pack requests" segment. Once a day the cron sends the one follow-up to contacts created three days earlier who have not unsubscribed. Each contact falls in exactly one day, and an idempotency key per contact guards re-runs, so nobody gets more than one. The CASL footer (sender, postal address from an environment variable, one-click unsubscribe link and List-Unsubscribe headers) is added automatically.

## Proposal

- **Who gets it:** only people who asked for the one-pager and prompt pack (email entered and consent box ticked). Nobody else.
- **When:** 3 days after the first email (long enough to try the prompts, short enough to still be fresh).
- **One email, then nothing.** No sequence after it.
- **From:** Briden Advisory <noreply@bridenadvisory.com> (same as the first email).
- **Subject:** Did the prompts hit the wall?
- **Opt-out:** the automatic CASL footer with a one-click unsubscribe link (same as the first email).

## Body

Hi,

A few days ago you took the Leak Score quiz and asked for five prompts to try on your own AI.

If you tried them, you probably noticed what I would expect: the first two worked, and the last three needed access your AI does not have. It cannot see your inbox, your calendar or your customer list.

That connection is the build. Whether it is worth doing for your business is exactly what the free assessment decides. It is 30 to 45 minutes about how your business actually runs, and you get a written recommendation naming the right starting tier, or an honest "not yet." No obligation.

[Book a conversation](https://bridenadvisory.com/contact)

Chris Briden
Briden Advisory

---
(Footer added automatically: why they are getting it, sender, postal address, one-click unsubscribe link, privacy link.)

## Notes for the review

1. **Consent wording** now mentions the one follow-up email (box still unticked by default).
2. **Wiring** is done with Resend contacts and a daily Vercel Cron, no extra data store. It needs a full-access Resend key and CRON_SECRET.
3. **CASL** is settled: the postal address is read from an environment variable and appears only in the footer of the delivery email and this follow-up. It is not in this repository and never on the website.
