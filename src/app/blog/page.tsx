import Link from 'next/link';
import type { Metadata } from 'next';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import NewsletterBand from '@/components/NewsletterBand';
import ArticleCard from '@/components/ArticleCard';
import { ChevronRight } from 'lucide-react';
import { blogPosts } from './blogData';
import { getAllArticles } from '@/lib/content';

export const metadata: Metadata = {
  title: 'Blog — Reviews, Guides & Gear Talk | The Carry Collective',
  description:
    'Expert reviews, buyer\'s guides, and deep dives on EDC, bags, camping & outdoors, travel carry, tech carry, and rucking gear from The Carry Collective.',
  alternates: {
    canonical: 'https://jointhecarry.com/blog',
  },
};

export default function BlogIndex() {
  const mdxArticles = getAllArticles();

  return (
    <div className="min-h-screen bg-cream text-ink">
      <Navbar />

      {/* Hero */}
      <section className="pt-14 sm:pt-20 pb-12 sm:pb-16 px-4 sm:px-6">
        <div className="max-w-5xl mx-auto">
          <nav className="flex items-center gap-1.5 text-sm text-ink/50 mb-10">
            <Link href="/" className="hover:text-rust transition-colors">Home</Link>
            <ChevronRight className="w-3.5 h-3.5 opacity-60" />
            <span className="text-rust font-medium">Blog</span>
          </nav>

          <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-navy-ink mb-4">
            The Carry Blog
          </h1>
          <p className="text-lg sm:text-xl text-ink/65 max-w-2xl leading-relaxed">
            Expert reviews, buyer&apos;s guides, and deep dives on everything
            you carry — from pocket gear to camp kit to rucking fitness.
          </p>
        </div>
      </section>

      {/* MDX Articles */}
      {mdxArticles.length > 0 && (
        <section className="pb-16 px-4 sm:px-6">
          <div className="max-w-6xl mx-auto">
            <h2 className="font-display text-xl font-bold text-navy-ink mb-6">
              Latest
            </h2>
            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {mdxArticles.map((article) => (
                <ArticleCard
                  key={`${article.pillar}-${article.slug}`}
                  article={article}
                />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Archive (standalone posts) */}
      {blogPosts.length > 0 && (
        <section className="pb-16 px-4 sm:px-6 border-t border-tan/50 pt-12">
          <div className="max-w-6xl mx-auto">
            <h2 className="font-display text-xl font-bold text-navy-ink mb-6">
              From the Archive
            </h2>
            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {blogPosts.map((post) => (
                <Link
                  key={post.slug}
                  href={`/blog/${post.slug}`}
                  className="group block bg-white/70 border border-tan/70 rounded-xl p-6 shadow-sm hover:shadow-md hover:border-rust/50 transition-all"
                >
                  <div className="flex flex-wrap gap-2 mb-4">
                    {post.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs font-medium px-2 py-1 rounded-full bg-parchment text-ink/60"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <h3 className="font-display text-lg font-bold text-navy-ink mb-2 group-hover:text-navy transition-colors leading-tight">
                    {post.title}
                  </h3>
                  <p className="text-sm text-ink/70 mb-4 leading-relaxed line-clamp-3">
                    {post.description}
                  </p>
                  <div className="flex items-center gap-3 text-xs text-ink/50">
                    <time>
                      {new Date(post.date).toLocaleDateString('en-US', {
                        month: 'short',
                        day: 'numeric',
                        year: 'numeric',
                      })}
                    </time>
                    <span>·</span>
                    <span>{post.readTime}</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <NewsletterBand
        heading="Stay in the Loop"
        blurb="Get new reviews, guides, and gear picks delivered to your inbox. No spam, just gear."
      />
      <Footer />
    </div>
  );
}
