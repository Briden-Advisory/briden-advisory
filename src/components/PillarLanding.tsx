import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import NewsletterBand from "@/components/NewsletterBand";
import { ArrowRight, ChevronRight, Clock, Calendar } from "lucide-react";

export interface SubCategory {
  title: string;
  desc: string;
  href: string;
  itemCount?: number;
  image?: string; // URL for card background
}

export interface FeaturedContent {
  title: string;
  excerpt: string;
  href: string;
  tag: string;
  date?: string;
  readingTime?: string;
  tags?: string[];
}

interface PillarLandingProps {
  title: string;
  subtitle: string;
  description: string;
  iconName?: string;
  accentColor: string; // kept for compatibility; the field-guide theme is unified
  heroImage?: string;
  subcategories: SubCategory[];
  featuredContent: FeaturedContent[];
  ctaText?: string;
  ctaHref?: string;
}

export default function PillarLanding({
  title,
  subtitle,
  description,
  heroImage,
  subcategories,
  featuredContent,
}: PillarLandingProps) {
  return (
    <div className="min-h-screen bg-cream text-ink">
      <Navbar />

      {/* ═══════════════ HERO ═══════════════ */}
      <section className="relative pt-16 sm:pt-24 pb-14 sm:pb-20 px-4 sm:px-6 overflow-hidden">
        {heroImage && (
          <div className="absolute inset-0">
            <Image
              src={heroImage}
              alt=""
              fill
              className="object-cover"
              priority
              quality={80}
              sizes="100vw"
            />
            <div className="absolute inset-0 bg-navy-ink/60" />
            <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-cream to-transparent" />
          </div>
        )}

        <div className="relative z-10 max-w-5xl mx-auto">
          <nav
            className={`flex items-center gap-1.5 text-sm mb-10 sm:mb-14 ${
              heroImage ? "text-cream/75" : "text-ink/50"
            }`}
          >
            <Link href="/" className="hover:text-rust transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 opacity-60" />
            <span className={heroImage ? "text-tan" : "text-rust"}>{title}</span>
          </nav>

          <div className="text-center">
            <div className="inline-block px-3 py-1 rounded-full bg-rust text-white text-xs font-bold tracking-wide uppercase mb-4">
              {subtitle}
            </div>

            <h1
              className={`font-display text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight mb-4 sm:mb-6 ${
                heroImage ? "text-white" : "text-navy-ink"
              }`}
            >
              {title}
            </h1>

            <p
              className={`text-lg sm:text-xl max-w-2xl mx-auto leading-relaxed mb-8 sm:mb-10 ${
                heroImage ? "text-cream/90" : "text-ink/70"
              }`}
            >
              {description}
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <a
                href="#articles"
                className="inline-flex items-center justify-center px-8 py-3.5 rounded-full bg-rust hover:bg-rust-deep text-white text-base font-bold tracking-wide transition-all shadow-lg shadow-rust/25"
              >
                Browse the Latest
                <ArrowRight className="ml-2 w-4 h-4" />
              </a>
              <Link
                href="/reviews"
                className={`inline-flex items-center justify-center px-6 py-3.5 rounded-full border text-sm font-semibold transition-all ${
                  heroImage
                    ? "bg-white/10 hover:bg-white/20 border-white/30 text-white"
                    : "bg-white/60 hover:bg-white border-tan text-navy-deep"
                }`}
              >
                All Reviews
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════ SUBCATEGORIES GRID ═══════════════ */}
      {subcategories.length > 0 && (
        <section className="py-14 sm:py-20 px-4 sm:px-6">
          <div className="max-w-6xl mx-auto">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-center text-navy-ink mb-3">
              Browse by Category
            </h2>
            <p className="text-ink/60 text-center mb-10 sm:mb-12 max-w-xl mx-auto">
              Dive into a specific corner of {title} with reviews and
              buyer&apos;s guides.
            </p>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
              {subcategories.map((sub) => (
                <Link
                  key={sub.title}
                  href={sub.href}
                  className={`group relative rounded-xl overflow-hidden border border-tan/70 hover:border-rust/60 shadow-sm hover:shadow-md transition-all ${
                    sub.image ? "aspect-[4/3]" : "bg-white/70"
                  }`}
                >
                  {sub.image ? (
                    <>
                      <Image
                        src={sub.image}
                        alt={sub.title}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-navy-ink/90 via-navy-ink/40 to-transparent" />
                      <div className="absolute inset-0 flex flex-col justify-end p-5 sm:p-6">
                        <h3 className="font-display text-lg sm:text-xl font-bold text-white mb-1">
                          {sub.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-cream/85 leading-relaxed line-clamp-2 mb-2">
                          {sub.desc}
                        </p>
                        <div className="mt-1 flex items-center gap-1 text-sm font-semibold text-tan group-hover:gap-2 group-hover:text-white transition-all">
                          Explore <ArrowRight className="w-3.5 h-3.5" />
                        </div>
                      </div>
                    </>
                  ) : (
                    <div className="p-6 sm:p-7">
                      <h3 className="font-display text-lg sm:text-xl font-bold text-navy-ink mb-2 group-hover:text-navy transition-colors">
                        {sub.title}
                      </h3>
                      <p className="text-sm text-ink/70 leading-relaxed mb-4">
                        {sub.desc}
                      </p>
                      <div className="flex items-center gap-1 text-sm font-semibold text-rust group-hover:gap-2 transition-all">
                        Explore <ArrowRight className="w-3.5 h-3.5" />
                      </div>
                    </div>
                  )}
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ═══════════════ FEATURED CONTENT ═══════════════ */}
      {featuredContent.length > 0 && (
        <section
          id="articles"
          className="py-14 sm:py-20 px-4 sm:px-6 bg-parchment/60 border-y border-tan/50"
        >
          <div className="max-w-6xl mx-auto">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-navy-ink mb-2">
              Latest Reviews &amp; Guides
            </h2>
            <p className="text-ink/60 mb-10">
              {featuredContent.length}{" "}
              {featuredContent.length === 1 ? "article" : "articles"} — expert
              takes and deep dives.
            </p>

            {/* Featured article (first) */}
            <Link
              href={featuredContent[0].href}
              className="group block bg-white/80 border border-tan/70 hover:border-rust/50 rounded-2xl p-6 sm:p-8 mb-6 shadow-sm hover:shadow-md transition-all"
            >
              <div className="flex flex-wrap items-center gap-3 mb-3">
                <span className="text-xs font-bold uppercase tracking-wider text-rust">
                  {featuredContent[0].tag}
                </span>
                {featuredContent[0].date && (
                  <span className="text-xs text-ink/50 flex items-center gap-1">
                    <Calendar className="w-3 h-3" /> {featuredContent[0].date}
                  </span>
                )}
                {featuredContent[0].readingTime && (
                  <span className="text-xs text-ink/50 flex items-center gap-1">
                    <Clock className="w-3 h-3" /> {featuredContent[0].readingTime}
                  </span>
                )}
              </div>
              <h3 className="font-display text-xl sm:text-2xl font-bold text-navy-ink mb-2 group-hover:text-navy transition-colors">
                {featuredContent[0].title}
              </h3>
              <p className="text-ink/70 text-sm sm:text-base leading-relaxed mb-4 max-w-3xl">
                {featuredContent[0].excerpt}
              </p>
              {featuredContent[0].tags && (
                <div className="flex flex-wrap gap-2">
                  {featuredContent[0].tags.slice(0, 4).map((tag) => (
                    <span
                      key={tag}
                      className="text-xs bg-parchment text-ink/60 rounded-full px-2.5 py-0.5"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}
            </Link>

            {/* Remaining articles in grid */}
            {featuredContent.length > 1 && (
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                {featuredContent.slice(1).map((content) => (
                  <Link
                    key={content.title}
                    href={content.href}
                    className="group bg-white/70 border border-tan/70 hover:border-rust/50 rounded-xl p-5 sm:p-6 shadow-sm hover:shadow-md transition-all flex flex-col"
                  >
                    <div className="flex items-center gap-2 mb-3">
                      <span className="text-xs font-bold uppercase tracking-wider text-rust">
                        {content.tag}
                      </span>
                      {content.readingTime && (
                        <span className="text-xs text-ink/50">
                          {content.readingTime}
                        </span>
                      )}
                    </div>
                    <h3 className="font-display text-base sm:text-lg font-bold text-navy-ink mb-2 group-hover:text-navy transition-colors leading-snug">
                      {content.title}
                    </h3>
                    <p className="text-sm text-ink/70 leading-relaxed flex-1 mb-3 line-clamp-3">
                      {content.excerpt}
                    </p>
                    <div className="flex items-center justify-between mt-auto">
                      {content.date && (
                        <span className="text-xs text-ink/50">{content.date}</span>
                      )}
                      <div className="flex items-center gap-1 text-sm font-semibold text-rust group-hover:gap-2 transition-all">
                        Read <ArrowRight className="w-3.5 h-3.5" />
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </section>
      )}

      <NewsletterBand />
      <Footer />
    </div>
  );
}
