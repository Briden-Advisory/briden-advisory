import type { Metadata } from 'next';
import PillarLanding from '@/components/PillarLanding';
import { PILLAR_HEROES } from '@/lib/images';
import { getArticlesByPillar } from '@/lib/content';

export const metadata: Metadata = {
  title: 'Tech Carry — Pouches, Chargers, Slings & Everyday Tech | The Carry Collective',
  description:
    'Expert reviews and guides for tech carry: pouches and organizers, tech slings, chargers and adapters, and the kits that keep your everyday tech in order.',
  alternates: { canonical: 'https://jointhecarry.com/tech-carry' },
};

const subcategories = [
  {
    title: 'Pouches & Organization',
    desc: 'Tech pouches and cable organizers that end the tangled-bag era — the best of the breed, reviewed.',
    href: '/blog/tech-carry/best-tech-pouches-2026',
  },
  {
    title: 'Tech Slings',
    desc: 'Compact slings built for a phone, a tablet, and the day\'s worth of tech in between.',
    href: '/blog/tech-carry/best-tech-sling-bags-2026',
  },
  {
    title: 'Power & Adapters',
    desc: 'Universal travel adapters, chargers, and the power kit that works in 150+ countries.',
    href: '/blog/tech-carry/best-travel-adapters-2026',
  },
  {
    title: 'Tech Kits',
    desc: 'Complete travel tech kits — cables, chargers, and organizers that travel as one system.',
    href: '/blog/tech-carry/best-tech-travel-kits-2026',
  },
];

const typeLabels: Record<string, string> = {
  review: 'Review', guide: 'Guide', comparison: 'Comparison', news: 'News', opinion: 'Opinion',
};

function getFeaturedContent() {
  const articles = getArticlesByPillar('tech-carry');
  return articles.map((a) => ({
    title: a.frontmatter.title,
    excerpt: a.frontmatter.description,
    href: `/blog/tech-carry/${a.slug}`,
    tag: typeLabels[a.frontmatter.type] || a.frontmatter.type,
    date: new Date(a.frontmatter.date).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    }),
    tags: a.frontmatter.tags,
  }));
}

export default function TechCarryPage() {
  return (
    <PillarLanding
      title="Tech Carry"
      subtitle="New Pillar"
      description="The gear that carries your gear's batteries. Pouches, slings, chargers, and adapters — the everyday tech kit, organized and reviewed."
      accentColor="sky"
      heroImage={PILLAR_HEROES['tech-carry']}
      subcategories={subcategories}
      featuredContent={getFeaturedContent()}
    />
  );
}
