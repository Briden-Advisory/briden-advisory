// src/app/page.tsx — The Carry Collective Homepage
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import NewsletterBand from "@/components/NewsletterBand";
import ArticleCard from "@/components/ArticleCard";
import { ArrowRight, BookOpen, Compass, Star } from "lucide-react";
import { PILLAR_CARDS } from "@/lib/images";
import {
  getAllArticles,
  getArticlesByPillar,
  getFeaturedArticles,
  type Pillar,
} from "@/lib/content";

const PILLARS: {
  title: string;
  subtitle: string;
  desc: string;
  href: string;
  pillar: Pillar;
  image: string;
  isNew?: boolean;
}[] = [
  {
    title: "EDC",
    subtitle: "Everyday Carry",
    desc: "Knives, flashlights, multi-tools, pens, and wallets — the gear in your pockets.",
    href: "/edc",
    pillar: "edc",
    image: PILLAR_CARDS.edc,
  },
  {
    title: "Bags",
    subtitle: "Carry Systems",
    desc: "Backpacks, slings, messengers, and duffels — how you haul your world.",
    href: "/bags",
    pillar: "bags",
    image: PILLAR_CARDS.bags,
  },
  {
    title: "Camping & Outdoors",
    subtitle: "New",
    desc: "Tents, sleep systems, camp kitchens, and the gear that gets you outside.",
    href: "/camping",
    pillar: "camping",
    image: PILLAR_CARDS.camping,
    isNew: true,
  },
  {
    title: "Travel",
    subtitle: "On The Move",
    desc: "Carry-on luggage, one-bag packing, and guides for moving well.",
    href: "/travel",
    pillar: "travel",
    image: PILLAR_CARDS.travel,
  },
  {
    title: "Tech Carry",
    subtitle: "New",
    desc: "Pouches, chargers, adapters, and slings for the gear that runs your day.",
    href: "/tech-carry",
    pillar: "tech-carry",
    image: PILLAR_CARDS["tech-carry"],
    isNew: true,
  },
  {
    title: "Ruck",
    subtitle: "Loaded Carry",
    desc: "Rucksacks, weighted vests, plates, and training plans.",
    href: "/ruck",
    pillar: "ruck",
    image: PILLAR_CARDS.ruck,
  },
];

export default function HomePage() {
  const featured = getFeaturedArticles(undefined, 6);
  const latest = getAllArticles().slice(0, 9);
  const counts = Object.fromEntries(
    PILLARS.map((p) => [p.pillar, getArticlesByPillar(p.pillar).length])
  ) as Record<Pillar, number>;

  return (
    <div className="min-h-screen bg-cream text-ink">
      <Navbar />

      {/* ═══════════════ HERO ═══════════════ */}
      <section className="relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-[0.05] pointer-events-none"
          style={{
            backgroundImage: "url(/noise-texture.png)",
            backgroundSize: "300px",
          }}
        />
        <div className="relative max-w-4xl mx-auto px-5 sm:px-8 pt-14 sm:pt-20 pb-14 sm:pb-20 text-center">
          <div className="mb-6 flex justify-center">
            <Image
              src="/logo.png"
              alt="The Carry Collective shield logo"
              width={1920}
              height={1280}
              className="h-36 sm:h-48 w-auto rounded-md shadow-lg shadow-navy-ink/20 ring-1 ring-tan"
              priority
            />
          </div>

          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold leading-[1.05] tracking-tight text-navy-ink mb-5">
            Reviews. Guides. Gear.
            <span className="block text-rust mt-1">Everything You Carry.</span>
          </h1>

          <p className="text-base sm:text-lg text-ink/70 mb-8 max-w-2xl mx-auto leading-relaxed">
            Field notes on the gear you carry — in your pockets, on your back,
            at the campsite, and on the road. Expert reviews and buyer&apos;s
            guides for EDC, bags, camping &amp; outdoors, travel, tech carry,
            and rucking. No accounts, no noise — just the content.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              href="/blog"
              className="inline-flex items-center justify-center w-full sm:w-auto px-8 py-3.5 rounded-full bg-rust hover:bg-rust-deep text-white text-base font-bold tracking-wide transition-all shadow-lg shadow-rust/25"
            >
              Browse the Guides
              <ArrowRight className="ml-2 w-4 h-4" />
            </Link>
            <Link
              href="/reviews"
              className="inline-flex items-center justify-center w-full sm:w-auto px-8 py-3.5 rounded-full bg-white/60 hover:bg-white border border-tan text-navy-deep text-base font-semibold transition-all"
            >
              Read Reviews
            </Link>
          </div>
        </div>
      </section>

      {/* ═══════════════ FEATURED ═══════════════ */}
      {featured.length > 0 && (
        <section className="py-14 sm:py-20 px-4 sm:px-6 bg-parchment/60 border-y border-tan/50">
          <div className="max-w-6xl mx-auto">
            <div className="flex items-end justify-between mb-8 sm:mb-10">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-rust mb-2">
                  Start Here
                </p>
                <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold text-navy-ink">
                  Featured Reviews &amp; Guides
                </h2>
              </div>
              <Link
                href="/blog"
                className="hidden sm:inline-flex items-center gap-1 text-sm font-semibold text-navy hover:text-rust transition"
              >
                All articles <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
              {featured.map((article) => (
                <ArticleCard
                  key={`${article.pillar}-${article.slug}`}
                  article={article}
                />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ═══════════════ SIX PILLARS ═══════════════ */}
      <section className="py-14 sm:py-20 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold text-center text-navy-ink mb-3">
            Six Ways to Carry
          </h2>
          <p className="text-ink/60 text-center mb-10 sm:mb-12 max-w-2xl mx-auto">
            Whether it&apos;s in your pocket, on your back, at the airport, or
            under the stars — start with the carry that fits your day.
          </p>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {PILLARS.map((pillar) => (
              <Link
                key={pillar.title}
                href={pillar.href}
                className="group relative rounded-xl overflow-hidden border border-tan/70 hover:border-rust/60 transition-all aspect-[4/3] shadow-sm hover:shadow-lg"
              >
                <Image
                  src={pillar.image}
                  alt={pillar.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-ink/90 via-navy-ink/40 to-transparent" />
                <div className="absolute inset-0 flex flex-col justify-end p-5 sm:p-6">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-rust text-white">
                      {pillar.subtitle}
                    </span>
                    {counts[pillar.pillar] > 0 ? (
                      <span className="text-[11px] font-medium text-cream/85">
                        {counts[pillar.pillar]}{" "}
                        {counts[pillar.pillar] === 1 ? "article" : "articles"}
                      </span>
                    ) : (
                      <span className="text-[11px] font-medium text-cream/85">
                        Guides in the works
                      </span>
                    )}
                  </div>
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-white mb-1">
                    {pillar.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-cream/85 leading-relaxed line-clamp-2">
                    {pillar.desc}
                  </p>
                  <div className="mt-3 flex items-center gap-1 text-sm font-semibold text-tan group-hover:gap-2 group-hover:text-white transition-all">
                    Explore <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════ HOW WE WORK ═══════════════ */}
      <section className="py-14 sm:py-20 px-4 sm:px-6 bg-parchment/60 border-y border-tan/50">
        <div className="max-w-5xl mx-auto">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-center text-navy-ink mb-10">
            Just the Content
          </h2>
          <div className="grid sm:grid-cols-3 gap-4 sm:gap-6">
            {[
              {
                icon: Star,
                title: "Honest Reviews",
                desc: "In-depth, independent reviews of the gear that matters. No paid placements — if we wouldn't carry it, we say so.",
              },
              {
                icon: BookOpen,
                title: "Buyer's Guides",
                desc: "Side-by-side picks for every budget, built from the specs and the carry experience that actually decide a purchase.",
              },
              {
                icon: Compass,
                title: "Field Notes",
                desc: "Practical guides from the trail, the airport, and the daily grind — written for people who use their gear.",
              },
            ].map((card) => {
              const Icon = card.icon;
              return (
                <div
                  key={card.title}
                  className="bg-white/70 border border-tan/70 rounded-xl p-6 shadow-sm"
                >
                  <div className="w-12 h-12 mb-4 rounded-lg bg-navy-deep flex items-center justify-center">
                    <Icon className="w-6 h-6 text-tan" />
                  </div>
                  <h3 className="font-display text-lg font-bold text-navy-ink mb-2">
                    {card.title}
                  </h3>
                  <p className="text-sm text-ink/70 leading-relaxed">{card.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ═══════════════ LATEST ═══════════════ */}
      {latest.length > 0 && (
        <section className="py-14 sm:py-20 px-4 sm:px-6">
          <div className="max-w-6xl mx-auto">
            <div className="flex items-end justify-between mb-8 sm:mb-10">
              <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold text-navy-ink">
                Latest from the Field
              </h2>
              <Link
                href="/blog"
                className="hidden sm:inline-flex items-center gap-1 text-sm font-semibold text-navy hover:text-rust transition"
              >
                All articles <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
              {latest.map((article) => (
                <ArticleCard
                  key={`${article.pillar}-${article.slug}`}
                  article={article}
                />
              ))}
            </div>
          </div>
        </section>
      )}

      <NewsletterBand />
      <Footer />
    </div>
  );
}
