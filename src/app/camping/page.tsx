import type { Metadata } from 'next';
import PillarLanding from '@/components/PillarLanding';
import { PILLAR_HEROES } from '@/lib/images';
import { getArticle, type Pillar } from '@/lib/content';

export const metadata: Metadata = {
  title: 'Camping & Outdoors — Tents, Sleep Systems & Camp Gear | The Carry Collective',
  description:
    'Camping and outdoors gear, reviewed the Carry Collective way. Our camping guides — tents, sleep systems, camp kitchens — are in the works; start with the camp-ready gear we already cover.',
  alternates: { canonical: 'https://jointhecarry.com/camping' },
};

const subcategories = [
  {
    title: 'Tents & Shelter',
    desc: 'Beginner and ultralight tents, tarps, and shelter systems. Guides in the works.',
    href: '/camping',
  },
  {
    title: 'Sleep System',
    desc: 'Sleeping bags, pads, and quilts rated for real nights out. Guides in the works.',
    href: '/camping',
  },
  {
    title: 'Camp Kitchen',
    desc: 'Stoves, cookware, coolers, and coffee at the campsite. Guides in the works.',
    href: '/camping',
  },
  {
    title: 'Packs & Footwear',
    desc: 'Trail packs and the boots that carry them. Guides in the works — footwear picks below.',
    href: '/camping',
  },
  {
    title: 'Camp Comfort',
    desc: 'Chairs, lanterns, and the small luxuries that make camp feel like home. Guides in the works.',
    href: '/camping',
  },
  {
    title: 'Power & Water',
    desc: 'Portable power stations, filters, and off-grid essentials. Guides in the works.',
    href: '/camping',
  },
];

const typeLabels: Record<string, string> = {
  review: 'Review', guide: 'Guide', comparison: 'Comparison', news: 'News', opinion: 'Opinion',
};

const CROSS_LISTED: { pillar: Pillar; slug: string }[] = [
  { pillar: 'bags', slug: 'patagonia-black-hole-duffel-55l-review' },
  { pillar: 'ruck', slug: 'best-rucking-boots-shoes-2026' },
  { pillar: 'edc', slug: 'victorinox-swiss-army-knife-guide' },
  { pillar: 'edc', slug: 'best-edc-flashlights-2026' },
];

function getFeaturedContent() {
  return CROSS_LISTED.flatMap(({ pillar, slug }) => {
    const article = getArticle(pillar, slug);
    if (!article) return [];
    const fm = article.frontmatter;
    return [
      {
        title: fm.title,
        excerpt: fm.description,
        href: `/blog/${pillar}/${slug}`,
        tag: typeLabels[fm.type] || fm.type,
        date: new Date(fm.date).toLocaleDateString('en-US', {
          month: 'short',
          day: 'numeric',
          year: 'numeric',
        }),
        tags: fm.tags,
      },
    ];
  });
}

export default function CampingPage() {
  return (
    <PillarLanding
      title="Camping & Outdoors"
      subtitle="New Pillar"
      description="Our newest beat. Dedicated camping guides — tents, sleep systems, camp kitchens, and more — are in the works. Until they land, here is the camp-ready gear we already review and recommend."
      accentColor="green"
      heroImage={PILLAR_HEROES.camping}
      subcategories={subcategories}
      featuredContent={getFeaturedContent()}
    />
  );
}
