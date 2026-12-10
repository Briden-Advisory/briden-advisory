# Proposed quiz follow-up email (DRAFT, for Bertram's review)

Status: **not wired up and not sent.** The Dec 10 brief says "one follow-up email only, no drip sequence" but gives no copy or timing. This is a proposal. Nothing in the code sends it.

## Proposal

- **Who gets it:** only people who asked for the one-pager and prompt pack (email entered and consent box ticked). Nobody else.
- **When:** 3 days after the first email (long enough to try the prompts, short enough to still be fresh).
- **One email, then nothing.** No sequence after it.
- **From:** Briden Advisory <noreply@bridenadvisory.com> (same as the first email).
- **Subject:** Did the prompts hit the wall?
- **Opt-out:** same line as the first email.

## Body

Hi,

A few days ago you took the Leak Score quiz and asked for five prompts to try on your own AI.

If you tried them, you probably noticed what I would expect: the first two worked, and the last three needed access your AI does not have. It cannot see your inbox, your calendar or your customer list.

That connection is the build. Whether it is worth doing for your business is exactly what the free assessment decides. It is 30 to 45 minutes about how your business actually runs, and you get a written recommendation naming the right starting tier, or an honest "not yet." No obligation.

[Book a conversation](https://bridenadvisory.com/contact)

Chris Briden
Briden Advisory

---
This is the one follow-up to the email you asked for on the quiz at bridenadvisory.com, and the last one unless you reply. To opt out of any further email from us, tell us at https://bridenadvisory.com/contact and we will remove your address.

## Notes for the review

1. **Consent wording.** The capture form currently asks consent only for "the one-pager and the five prompts". If a follow-up is approved, the checkbox text should be updated to mention one follow-up email.
2. **Wiring it up** needs somewhere to store "send on day N" (a data store such as Vercel KV/Blob, or Resend scheduled sends at capture time, which could schedule the follow-up three days out when the first email is sent). That is infrastructure Chris has not approved, so it is not built.
3. **CASL.** Commercial emails need a valid mailing address under CASL. The site rule is no published physical address. Chris should confirm how he wants to handle the sender address line for the quiz emails (a PO Box or similar, as the site's CASL guide suggests).
