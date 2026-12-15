import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { AI_SAFELY_GUIDE } from "@/lib/guides";
import GuideArticle, { type ArticleFaq, type ArticleSection } from "@/components/GuideArticle";

export const metadata: Metadata = pageMetadata({
  title: AI_SAFELY_GUIDE.title,
  description: AI_SAFELY_GUIDE.description,
  path: AI_SAFELY_GUIDE.href,
});

const SECTIONS: ArticleSection[] = [
  {
    heading: "Pick a low-risk first job",
    paragraphs: [
      "Start where a mistake is cheap and easy to catch: drafting replies you will read before they go out, summarizing a long email thread, sorting the inbox, or turning your notes into a tidy quote for you to check. Leave anything final, such as prices, refunds or decisions about a person, with a person.",
    ],
  },
  {
    heading: "Be careful what you put in",
    paragraphs: [
      "Customer names, addresses, phone numbers, and anything about health or money are personal information. Before you put any of it into an AI tool, check whether you need to at all. Often you can describe the situation without the details.",
      "In Canada, PIPEDA says an organization is responsible for the personal information under its control, and must name someone to be accountable for it. That stays true when the information sits in an AI tool you use. (PIPEDA fair information principles)",
      "Use a business account, read the provider's data settings, and find out whether what you type can be used to train their models and how to switch that off if you prefer.",
    ],
  },
  {
    heading: "Keep a person approving what goes out",
    paragraphs: [
      "AI tools can be confidently wrong. Set it up so the assistant drafts and you approve, especially for prices, dates, names and anything you would not want to take back. As you trust it on a task, loosen the limits for that task only.",
    ],
  },
  {
    heading: "Tell people when they are talking to an assistant",
    paragraphs: [
      "If customers will chat with or receive messages from an AI assistant, say so up front. The Office of the Privacy Commissioner of Canada's principles for generative AI say that people using a public-facing AI tool should know they are interacting with one, and be told about privacy risks and ways to reduce them, such as not entering personal information unless necessary. (OPC)",
    ],
  },
  {
    heading: "Own the accounts",
    bullets: [
      "Set up the AI platform in your business's name, paid by your business, not in a contractor's or employee's personal account.",
      "Turn on two-step verification and do not share one login between people.",
      "Know how to remove someone's access the day they leave.",
      "Make sure the setup, the instructions and the data stay with you if you change providers.",
    ],
  },
  {
    heading: "Write the rules on one page",
    paragraphs: [
      "A single page is enough: what the assistant may do on its own, what it must ask you about first, what it must never do, who checks its work, and what information it may use. Review it when something goes wrong and every few months anyway.",
    ],
  },
];

const FAQS: ArticleFaq[] = [
  {
    q: "Can I use ChatGPT or another AI tool with customer information in Canada?",
    a: "You can, but you stay responsible for that information. Use only what you need, use business accounts with settings you have checked, and keep a person approving what goes out. This is general information, not legal advice; the official sources below are a good place to start.",
  },
  {
    q: "Do I have to tell customers they are dealing with AI?",
    a: "The privacy commissioner's principles for generative AI say people interacting with a public-facing AI tool should be told so. It is also simply good practice: customers who know they are talking to an assistant are less likely to feel misled.",
  },
  {
    q: "Which AI platform is safest for a small business?",
    a: "It depends on your work and what you already use. We build on Muse, ChatGPT, Claude, Gemini and Grok, always in your own accounts, and recommend Muse today. Whichever you choose, the habits in this guide matter more than the brand.",
  },
  {
    q: "What if the assistant gets something wrong?",
    a: "It works inside guardrails you set. It drafts; you approve anything above your limits. Nothing reaches a customer that you have not cleared, until you decide otherwise.",
  },
];

export default function UsingAiSafelyGuidePage() {
  return (
    <GuideArticle
      guide={AI_SAFELY_GUIDE}
      eyebrow="Guide · Using AI safely"
      title="How a small business can start using AI safely"
      intro="AI tools can take real work off an owner's plate, but most small businesses have no IT department to tell them what is safe. You do not need one. A few plain habits cover most of the risk: start small, be careful with customer information, keep a person approving what goes out, and own the accounts. This guide walks through each one. It is general information, not legal advice; the official sources are linked below."
      sections={SECTIONS}
      tool={{
        afterSection: 1,
        heading: "Not sure where AI would help first?",
        text: "Six taps, about two minutes. The Leak Score quiz shows where your front office leaks: slow replies, missed calls, quiet quotes, admin hours and missing reviews.",
        href: "/quiz",
        label: "Take the two minute quiz",
      }}
      faqs={FAQS}
      related={[
        { label: "Fix a Leak: your inbox and calendar, handled (C$999)", href: "/services/fix-a-leak" },
        { label: "What to automate first in a small service business", href: "/guides/what-to-automate-first" },
        { label: "Texting customers in Canada: CASL basics", href: "/guides/texting-customers-casl" },
      ]}
      contactHref="/contact"
      sources={[
        {
          label: "Office of the Privacy Commissioner of Canada, Principles for responsible, trustworthy and privacy-protective generative AI technologies",
          href: "https://www.priv.gc.ca/en/privacy-topics/technology/artificial-intelligence/gd_principles_ai/",
        },
        {
          label: "Office of the Privacy Commissioner of Canada, PIPEDA fair information principles",
          href: "https://www.priv.gc.ca/en/privacy-topics/privacy-laws-in-canada/the-personal-information-protection-and-electronic-documents-act-pipeda/p_principle/",
        },
        {
          label: "Office of the Privacy Commissioner of Canada, PIPEDA requirements in brief",
          href: "https://www.priv.gc.ca/en/privacy-topics/privacy-laws-in-canada/the-personal-information-protection-and-electronic-documents-act-pipeda/pipeda_brief/",
        },
      ]}
    />
  );
}
