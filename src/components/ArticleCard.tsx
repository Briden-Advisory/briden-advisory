import Link from "next/link";
import { Clock } from "lucide-react";
import type { ArticleMeta, Pillar } from "@/lib/content";

export const PILLAR_LABELS: Record<Pillar, string> = {
  edc: "EDC",
  bags: "Bags",
  "tech-carry": "Tech Carry",
  camping: "Camping & Outdoors",
  travel: "Travel",
  ruck: "Ruck",
};

const typeLabels: Record<string, string> = {
  review: "Review",
  guide: "Guide",
  comparison: "Comparison",
  news: "News",
  opinion: "Opinion",
};

export default function ArticleCard({ article }: { article: ArticleMeta }) {
  const date = new Date(article.frontmatter.date).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  return (
    <Link
      href={`/blog/${article.pillar}/${article.slug}`}
      className="group flex flex-col bg-white/70 border border-tan/70 rounded-xl p-5 sm:p-6 shadow-sm hover:shadow-md hover:border-rust/50 transition-all"
    >
      <div className="flex flex-wrap items-center gap-2 mb-3">
        <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-navy-deep text-cream">
          {PILLAR_LABELS[article.pillar]}
        </span>
        <span className="text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full bg-parchment text-ink/70">
          {typeLabels[article.frontmatter.type] || article.frontmatter.type}
        </span>
        {article.frontmatter.rating !== undefined && (
          <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-rust/15 text-rust-deep">
            {article.frontmatter.rating.toFixed(1)} / 10
          </span>
        )}
      </div>
      <h3 className="font-display text-lg font-bold leading-snug text-navy-ink mb-2 group-hover:text-navy transition-colors">
        {article.frontmatter.title}
      </h3>
      <p className="text-sm text-ink/70 leading-relaxed line-clamp-3 flex-1">
        {article.frontmatter.description}
      </p>
      <div className="flex items-center gap-3 text-xs text-ink/50 mt-4">
        <time>{date}</time>
        <span aria-hidden>·</span>
        <span className="inline-flex items-center gap-1">
          <Clock className="w-3 h-3" /> {article.readingTime}
        </span>
      </div>
    </Link>
  );
}
