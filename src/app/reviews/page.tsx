import type { Metadata } from 'next';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import NewsletterBand from '@/components/NewsletterBand';
import ArticleCard from '@/components/ArticleCard';
import { ArrowRight, Pocket, Backpack, Tent, Plane, Cpu, Dumbbell, Star } from 'lucide-react';
import { getAllArticles, getArticlesByPillar, type Pillar } from '@/lib/content';

export const metadata: Metadata = {
  title: 'Gear Reviews — Expert EDC, Bag, Travel, Tech & Rucking Reviews',
  description:
    'In-depth, honest gear reviews from The Carry Collective. Knives, backpacks, luggage, tech carry, and rucking gear — everything you carry, reviewed.',
  alternates: { canonical: 'https://jointhecarry.com/reviews' },
};

const REVIEW_CATEGORIES: {
  icon: React.ElementType;
  title: string;
  desc: string;
  href: string;
  pillar: Pillar;
}[] = [
  { icon: Pocket, title: 'EDC Reviews', desc: 'Knives, flashlights, multi-tools, pens, and wallets.', href: '/edc', pillar: 'edc' },
  { icon: Backpack, title: 'Bag Reviews', desc: 'Backpacks, slings, messengers, and duffels.', href: '/bags', pillar: 'bags' },
  { icon: Tent, title: 'Camping Reviews', desc: 'Tents, sleep systems, and camp gear — in the works.', href: '/camping', pillar: 'camping' },
  { icon: Plane, title: 'Travel Reviews', desc: 'Luggage, packing systems, and travel accessories.', href: '/travel', pillar: 'travel' },
  { icon: Cpu, title: 'Tech Carry Reviews', desc: 'Pouches, chargers, slings, and everyday tech.', href: '/tech-carry', pillar: 'tech-carry' },
  { icon: Dumbbell, title: 'Ruck Reviews', desc: 'Rucksacks, vests, plates, and training gear.', href: '/ruck', pillar: 'ruck' },
];

export default function ReviewsPage() {
  const reviews = getAllArticles().filter(
    (a) => a.frontmatter.type === 'review'
  );

  return (
    <div className="min-h-screen bg-cream text-ink">
      <Navbar />

      {/* ═══════════════ HERO ═══════════════ */}
      <section className="pt-14 sm:pt-20 pb-12 sm:pb-16 px-4 sm:px-6">
        <div className="max-w-5xl mx-auto text-center">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-navy-deep mb-6">
            <Star className="w-7 h-7 text-tan" />
          </div>
          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-navy-ink mb-4 sm:mb-6">
            Gear Reviews
          </h1>
          <p className="text-lg sm:text-xl text-ink/65 max-w-2xl mx-auto leading-relaxed">
            In-depth, honest reviews. No fluff, no paid placements — just real
            opinions on the gear that matters, rated out of 10.
          </p>
        </div>
      </section>

      {/* ═══════════════ CATEGORY CARDS ═══════════════ */}
      <section className="py-10 sm:py-14 px-4 sm:px-6 bg-parchment/60 border-y border-tan/50">
        <div className="max-w-6xl mx-auto">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {REVIEW_CATEGORIES.map((cat) => {
              const Icon = cat.icon;
              const count = getArticlesByPillar(cat.pillar).filter(
                (a) => a.frontmatter.type === 'review'
              ).length;
              return (
                <Link
                  key={cat.title}
                  href={cat.href}
                  className="group bg-white/70 border border-tan/70 rounded-xl p-5 shadow-sm hover:shadow-md hover:border-rust/50 transition-all"
                >
                  <div className="w-11 h-11 mb-3 rounded-lg bg-navy-deep flex items-center justify-center group-hover:scale-105 transition-transform">
                    <Icon className="w-5 h-5 text-tan" />
                  </div>
                  <h3 className="font-display text-base font-bold text-navy-ink mb-1">
                    {cat.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-ink/65 leading-relaxed">{cat.desc}</p>
                  <p className="text-xs text-ink/45 mt-2 font-medium">
                    {count > 0 ? `${count} ${count === 1 ? 'review' : 'reviews'}` : 'Coming soon'}
                  </p>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* ═══════════════ ALL REVIEWS ═══════════════ */}
      <section className="py-14 sm:py-20 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center justify-between mb-10">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-navy-ink">
              All Reviews
            </h2>
            <Link
              href="/blog"
              className="text-sm text-navy hover:text-rust font-semibold flex items-center gap-1 transition"
            >
              All articles <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {reviews.length > 0 ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
              {reviews.map((article) => (
                <ArticleCard
                  key={`${article.pillar}-${article.slug}`}
                  article={article}
                />
              ))}
            </div>
          ) : (
            <p className="text-ink/60">Reviews are on their way.</p>
          )}
        </div>
      </section>

      <NewsletterBand
        heading="Reviews in Your Inbox"
        blurb="Every new review and buyer's guide, delivered by email. No account, no spam."
      />
      <Footer />
    </div>
  );
}
