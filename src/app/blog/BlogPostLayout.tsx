import Link from 'next/link';
import Image from 'next/image';
import WaitlistForm from '@/components/WaitlistForm';

interface BlogPostLayoutProps {
  title: string;
  date: string;
  readTime: string;
  tags: string[];
  children: React.ReactNode;
}

export default function BlogPostLayout({
  title,
  date,
  readTime,
  tags,
  children,
}: BlogPostLayoutProps) {
  const formattedDate = new Date(date).toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });

  return (
    <div className="min-h-screen bg-cream text-ink">
      {/* Header */}
      <header className="bg-navy-deep">
        <div className="max-w-3xl mx-auto px-6 py-5 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3 hover:opacity-85 transition">
            <Image
              src="/logo.png"
              alt="The Carry Collective"
              width={1920}
              height={1280}
              className="h-10 w-auto rounded-sm"
            />
            <span className="font-display font-bold text-lg text-cream">The Carry Collective</span>
          </Link>
          <Link
            href="/blog"
            className="text-sm text-cream/70 hover:text-cream transition font-medium"
          >
            &larr; All Posts
          </Link>
        </div>
      </header>

      {/* Article */}
      <article className="max-w-3xl mx-auto px-6 py-12">
        {/* Meta */}
        <div className="mb-8">
          <div className="flex flex-wrap gap-2 mb-4">
            {tags.map((tag) => (
              <span
                key={tag}
                className="text-xs font-semibold px-2.5 py-1 rounded-full bg-rust/15 text-rust-deep"
              >
                {tag}
              </span>
            ))}
          </div>
          <h1 className="font-display text-3xl md:text-4xl font-bold mb-4 leading-tight text-navy-ink">{title}</h1>
          <div className="flex items-center gap-3 text-sm text-ink/50">
            <time>{formattedDate}</time>
            <span>·</span>
            <span>{readTime}</span>
          </div>
        </div>

        {/* Content */}
        <div className="prose prose-lg max-w-none prose-headings:font-display prose-headings:text-navy-ink prose-p:text-ink/80 prose-a:text-rust-deep prose-strong:text-navy-ink prose-li:text-ink/80">
          {children}
        </div>

        {/* Newsletter CTA */}
        <div className="mt-16 p-8 rounded-2xl bg-navy-deep text-center">
          <h3 className="font-display text-2xl font-bold text-cream mb-3">Get the Field Notes</h3>
          <p className="text-cream/70 mb-6 max-w-lg mx-auto">
            New reviews, buyer&apos;s guides, and gear picks from The Carry
            Collective, delivered by email. No account, no spam.
          </p>
          <WaitlistForm
            signupType="general"
            source="blog-post"
            className="max-w-md mx-auto"
            buttonText="Subscribe"
            variant="hero"
          />
        </div>
      </article>

      {/* Footer */}
      <footer className="border-t border-tan/60 py-8 px-6 text-center text-sm text-ink/50">
        <Link href="/blog" className="text-rust-deep hover:text-rust transition font-medium">
          Read more on the blog
        </Link>
        <p className="mt-2">&copy; 2026 The Carry Collective</p>
      </footer>
    </div>
  );
}
