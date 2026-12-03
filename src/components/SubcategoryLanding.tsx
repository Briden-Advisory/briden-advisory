import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import NewsletterBand from "@/components/NewsletterBand";
import { ArrowRight, ChevronRight, Clock, Calendar, Check } from "lucide-react";

const typeLabels: Record<string, string> = {
  review: "Review",
  guide: "Guide",
  comparison: "Comparison",
  news: "News",
  opinion: "Opinion",
};

export interface RelatedSubcategory {
  title: string;
  href: string;
}

export interface ArticleCard {
  title: string;
  description: string;
  href: string;
  type: string;
  date: string;
  readingTime: string;
  tags: string[];
}

interface SubcategoryLandingProps {
  title: string;
  pillarTitle: string;
  pillarHref: string;
  description: string;
  iconName?: string;
  accentColor: string; // kept for compatibility; the field-guide theme is unified
  heroImage?: string;
  features: string[];
  relatedSubcategories: RelatedSubcategory[];
  articles?: ArticleCard[];
}

export default function SubcategoryLanding({
  title,
  pillarTitle,
  pillarHref,
  description,
  heroImage,
  features,
  relatedSubcategories,
  articles = [],
}: SubcategoryLandingProps) {
  const hasArticles = articles.length > 0;

  return (
    <div className="min-h-screen bg-cream text-ink">
      <Navbar />

      {/* ═══════════════ HERO ═══════════════ */}
      <section className="relative pt-16 sm:pt-24 pb-14 sm:pb-20 px-4 sm:px-6 overflow-hidden">
        {heroImage && (
          <div className="absolute inset-0">
            <Image src={heroImage} alt="" fill className="object-cover" priority quality={80} />
            <div className="absolute inset-0 bg-navy-ink/60" />
            <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-cream to-transparent" />
          </div>
        )}

        <div className="relative z-10 max-w-4xl mx-auto">
          <nav
            className={`flex items-center gap-1.5 text-sm mb-10 sm:mb-14 ${
              heroImage ? "text-cream/75" : "text-ink/50"
            }`}
          >
            <Link
              href={pillarHref}
              className={heroImage ? "text-tan hover:underline" : "text-navy hover:underline"}
            >
              {pillarTitle}
            </Link>
            <ChevronRight className="w-3.5 h-3.5 opacity-60" />
            <span className={heroImage ? "text-cream" : "text-ink/80"}>{title}</span>
          </nav>

          <div className="text-center">
            {hasArticles && (
              <div className="inline-block px-3 py-1 rounded-full bg-rust text-white text-xs font-bold tracking-wide uppercase mb-4">
                {articles.length} {articles.length === 1 ? "Article" : "Articles"}
              </div>
            )}
            <h1
              className={`font-display text-4xl sm:text-5xl font-bold tracking-tight mb-4 sm:mb-6 ${
                heroImage ? "text-white" : "text-navy-ink"
              }`}
            >
              {title}
            </h1>
            <p
              className={`text-lg sm:text-xl max-w-2xl mx-auto leading-relaxed ${
                heroImage ? "text-cream/90" : "text-ink/70"
              }`}
            >
              {description}
            </p>
          </div>
        </div>
      </section>

      {/* ═══════════════ ARTICLES GRID ═══════════════ */}
      {hasArticles && (
        <section className="py-12 sm:py-16 px-4 sm:px-6 bg-parchment/60 border-y border-tan/50">
          <div className="max-w-6xl mx-auto">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-center text-navy-ink mb-10">
              Latest Reviews &amp; Guides
            </h2>

            {/* Featured article (first) */}
            <Link
              href={articles[0].href}
              className="group block bg-white/80 border border-tan/70 hover:border-rust/50 rounded-2xl p-6 sm:p-8 mb-6 shadow-sm hover:shadow-md transition-all"
            >
              <div className="flex flex-wrap items-center gap-3 mb-3">
                <span className="text-xs font-bold uppercase tracking-wider text-rust">
                  {typeLabels[articles[0].type] || articles[0].type}
                </span>
                <span className="text-xs text-ink/50 flex items-center gap-1">
                  <Calendar className="w-3 h-3" /> {articles[0].date}
                </span>
                <span className="text-xs text-ink/50 flex items-center gap-1">
                  <Clock className="w-3 h-3" /> {articles[0].readingTime}
                </span>
              </div>
              <h3 className="font-display text-xl sm:text-2xl font-bold text-navy-ink mb-2 group-hover:text-navy transition-colors">
                {articles[0].title}
              </h3>
              <p className="text-ink/70 text-sm sm:text-base leading-relaxed mb-4 max-w-3xl">
                {articles[0].description}
              </p>
              <div className="flex flex-wrap gap-2">
                {articles[0].tags.slice(0, 4).map((tag) => (
                  <span key={tag} className="text-xs bg-parchment text-ink/60 rounded-full px-2.5 py-0.5">
                    {tag}
                  </span>
                ))}
              </div>
            </Link>

            {/* Remaining articles */}
            {articles.length > 1 && (
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                {articles.slice(1).map((article) => (
                  <Link
                    key={article.href}
                    href={article.href}
                    className="group bg-white/70 border border-tan/70 hover:border-rust/50 rounded-xl p-5 sm:p-6 shadow-sm hover:shadow-md transition-all flex flex-col"
                  >
                    <div className="flex items-center gap-2 mb-3">
                      <span className="text-xs font-bold uppercase tracking-wider text-rust">
                        {typeLabels[article.type] || article.type}
                      </span>
                      <span className="text-xs text-ink/50">{article.readingTime}</span>
                    </div>
                    <h3 className="font-display text-base sm:text-lg font-bold text-navy-ink mb-2 group-hover:text-navy transition-colors leading-snug">
                      {article.title}
                    </h3>
                    <p className="text-ink/70 text-sm leading-relaxed flex-1 mb-3 line-clamp-3">
                      {article.description}
                    </p>
                    <div className="flex items-center gap-1 text-sm font-semibold text-rust group-hover:gap-2 transition-all mt-auto">
                      Read more <ArrowRight className="w-3.5 h-3.5" />
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </section>
      )}

      {/* ═══════════════ WHAT TO EXPECT ═══════════════ */}
      <section className="py-14 sm:py-20 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-center text-navy-ink mb-10">
            {hasArticles ? "More on the Way" : "What You'll Find Here"}
          </h2>

          <div className="grid sm:grid-cols-2 gap-4">
            {features.map((feature) => (
              <div
                key={feature}
                className="flex items-start gap-3 bg-white/70 border border-tan/70 rounded-xl p-5 shadow-sm"
              >
                <span className="mt-0.5 w-5 h-5 rounded-full bg-navy-deep flex items-center justify-center shrink-0">
                  <Check className="w-3 h-3 text-tan" />
                </span>
                <span className="text-sm text-ink/80">{feature}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <NewsletterBand
        heading={hasArticles ? "Never Miss a Review" : "Be the First to Know"}
        blurb={
          hasArticles
            ? "New reviews, comparisons, and buyer's guides as they publish — straight to your inbox."
            : "We're writing expert reviews and buyer's guides for this category. Get the newsletter and you'll hear when they land."
        }
      />

      {/* ═══════════════ RELATED ═══════════════ */}
      {relatedSubcategories.length > 0 && (
        <section className="py-14 sm:py-20 px-4 sm:px-6">
          <div className="max-w-4xl mx-auto">
            <h2 className="font-display text-xl sm:text-2xl font-bold text-center text-navy-ink mb-8">
              Explore More in {pillarTitle}
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {relatedSubcategories.map((sub) => (
                <Link
                  key={sub.title}
                  href={sub.href}
                  className="group bg-white/70 border border-tan/70 hover:border-rust/50 rounded-xl p-5 shadow-sm hover:shadow-md transition-all"
                >
                  <h3 className="font-display text-base font-bold text-navy-ink mb-1 group-hover:text-navy transition-colors">
                    {sub.title}
                  </h3>
                  <div className="flex items-center gap-1 text-sm font-semibold text-rust group-hover:gap-2 transition-all">
                    Explore <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <Footer />
    </div>
  );
}
