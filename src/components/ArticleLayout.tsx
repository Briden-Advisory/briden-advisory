'use client';

import Link from 'next/link';
import { ChevronRight, Clock, Calendar } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import NewsletterBand from '@/components/NewsletterBand';
import type { ArticleFrontmatter, Pillar } from '@/lib/content';

const pillarMeta: Record<Pillar, { label: string; href: string }> = {
  edc: { label: 'EDC', href: '/edc' },
  bags: { label: 'Bags', href: '/bags' },
  camping: { label: 'Camping & Outdoors', href: '/camping' },
  travel: { label: 'Travel', href: '/travel' },
  'tech-carry': { label: 'Tech Carry', href: '/tech-carry' },
  ruck: { label: 'Ruck', href: '/ruck' },
};

const typeBadgeColors: Record<string, string> = {
  review: 'bg-rust/15 text-rust-deep',
  guide: 'bg-navy/10 text-navy',
  comparison: 'bg-tan/40 text-yellow-900',
  news: 'bg-navy-deep/10 text-navy-deep',
  opinion: 'bg-parchment text-ink/70',
};

interface ArticleLayoutProps {
  frontmatter: ArticleFrontmatter;
  pillar: Pillar;
  readingTime: string;
  children: React.ReactNode;
}

export default function ArticleLayout({
  frontmatter,
  pillar,
  readingTime,
  children,
}: ArticleLayoutProps) {
  const pm = pillarMeta[pillar];
  const badgeColor = typeBadgeColors[frontmatter.type] || typeBadgeColors.guide;

  const formattedDate = new Date(frontmatter.date).toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });

  return (
    <div className="min-h-screen bg-cream text-ink">
      <Navbar />

      <article className="pt-14 sm:pt-20 pb-16 px-4 sm:px-6">
        <div className="max-w-3xl mx-auto">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-1.5 text-sm text-ink/50 mb-8">
            <Link href="/" className="hover:text-rust transition-colors">Home</Link>
            <ChevronRight className="w-3.5 h-3.5 opacity-60" />
            <Link href={pm.href} className="text-navy font-medium hover:underline">{pm.label}</Link>
            <ChevronRight className="w-3.5 h-3.5 opacity-60" />
            <span className="text-ink/70 truncate max-w-[220px]">{frontmatter.title}</span>
          </nav>

          {/* Meta header */}
          <div className="mb-10">
            <div className="flex flex-wrap items-center gap-2 mb-4">
              <span className={`text-xs font-semibold px-2.5 py-1 rounded-full uppercase tracking-wide ${badgeColor}`}>
                {frontmatter.type}
              </span>
              {frontmatter.rating !== undefined && (
                <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-navy-deep text-cream uppercase tracking-wide">
                  Rated {frontmatter.rating.toFixed(1)} / 10
                </span>
              )}
              {frontmatter.tags.map((tag) => (
                <span key={tag} className="text-xs font-medium px-2 py-1 rounded-full bg-parchment text-ink/60">
                  {tag}
                </span>
              ))}
            </div>

            <h1 className="font-display text-3xl sm:text-4xl md:text-[2.75rem] font-bold tracking-tight leading-tight text-navy-ink mb-4">
              {frontmatter.title}
            </h1>

            <p className="text-lg text-ink/65 leading-relaxed mb-5">
              {frontmatter.description}
            </p>

            <div className="flex items-center gap-4 text-sm text-ink/50">
              <div className="flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5" />
                <time>{formattedDate}</time>
              </div>
              <div className="flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5" />
                <span>{readingTime}</span>
              </div>
              {frontmatter.author && (
                <>
                  <span className="text-tan">·</span>
                  <span>By {frontmatter.author}</span>
                </>
              )}
            </div>
          </div>

          {/* Affiliate disclosure */}
          {frontmatter.affiliateDisclosure && (
            <div className="mb-8 p-4 rounded-lg bg-parchment/70 border border-tan/60 text-xs text-ink/60 leading-relaxed">
              <strong className="text-ink/80">Disclosure:</strong> This article contains affiliate links. If you purchase through these links, we may earn a small commission at no extra cost to you. This helps support The Carry Collective and allows us to continue creating free content.
            </div>
          )}

          {/* MDX Content */}
          <div className="prose prose-lg max-w-none prose-headings:font-display prose-headings:text-navy-ink prose-p:text-ink/80 prose-a:text-rust-deep prose-a:font-medium prose-strong:text-navy-ink prose-li:text-ink/80 prose-blockquote:border-rust/50 prose-blockquote:text-ink/70 prose-code:text-rust-deep prose-code:bg-parchment prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded prose-img:rounded-xl prose-table:border-collapse prose-table:w-full prose-table:text-sm prose-th:bg-parchment prose-th:text-navy-ink prose-th:font-semibold prose-th:px-4 prose-th:py-3 prose-th:text-left prose-th:border prose-th:border-tan prose-td:px-4 prose-td:py-2.5 prose-td:border prose-td:border-tan/60 prose-td:text-ink/80 prose-thead:border-b-2 prose-thead:border-tan [&_tbody_tr:nth-child(even)]:bg-parchment/40 [&_table]:rounded-lg [&_table]:overflow-hidden [&_figure]:overflow-x-auto [&_table]:my-8">
            {children}
          </div>
        </div>
      </article>

      <NewsletterBand />
      <Footer />
    </div>
  );
}
