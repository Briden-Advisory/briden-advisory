// "Five prompts to try tonight", from section 2 of Bertram's Dec 10, 2026
// brief. Prompts are verbatim. Prompts 1 and 2 work on their own; prompts 3
// to 5 need live access that a plain AI chat does not have. The notes say
// what the connected version does instead, using only what the tier pages
// already state.
export type PackPrompt = {
  title: string;
  prompt: string;
  works: boolean;
  noticed: string;
  connected: string;
};

export const PROMPT_PACK: PackPrompt[] = [
  {
    title: "Paste an enquiry email",
    prompt: "Turn this into a polite reply that answers their question and offers two appointment times this week.",
    works: true,
    noticed: "This works on its own. Paste the enquiry in with the prompt.",
    connected:
      "The connected version sees the enquiry when it arrives, checks your calendar for the times, and drafts the reply in your voice for your one-tap approval. You do not paste anything.",
  },
  {
    title: "Follow up a quiet quote",
    prompt:
      "Draft a short follow-up for a quote I sent last week that has not been answered. Friendly, no pressure, one clear next step.",
    works: true,
    noticed: "This works on its own. Tell it the details of the quote.",
    connected:
      "The connected version knows which quotes have gone quiet and drafts the follow-up for you to approve. You do not have to remember to ask.",
  },
  {
    title: "Summarise your week",
    prompt: "Summarise everything in my inbox from this week and flag anything urgent.",
    works: false,
    noticed: "Notice the wall: it cannot see your inbox, so you have to paste everything in by hand.",
    connected:
      "The connected version reads your inbox itself, files it, and flags what needs you, so you open a clean inbox.",
  },
  {
    title: "Book and remind",
    prompt: "Check my calendar for Thursday, book Mrs. Lee in at 10, and send her a reminder the day before.",
    works: false,
    noticed: "Notice the wall: it has no access to your calendar and it cannot send anything.",
    connected:
      "The connected version is wired into your calendar, so it can book the appointment and send the confirmation and reminder, inside the rules you set.",
  },
  {
    title: "Ask for reviews",
    prompt:
      "Write a post-job email asking for a Google review and send it to every customer whose job I finished this week.",
    works: false,
    noticed: "Notice the wall: it does not know who your customers are.",
    connected:
      "The connected version is wired into your customer list and your jobs, so the review request goes out after each completed job.",
  },
];

export const PACK_CLOSING =
  "The prompts are not the hard part. Connecting them to your inbox, your calendar and your customer list is. That is the build.";
