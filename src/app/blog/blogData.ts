export interface BlogPost {
  slug: string;
  title: string;
  description: string;
  date: string;
  readTime: string;
  tags: string[];
}

export const blogPosts: BlogPost[] = [
  {
    slug: 'what-is-edc-everyday-carry-beginners-guide',
    title: "What is EDC? A Beginner's Guide to Everyday Carry",
    description:
      "New to everyday carry? Here's what EDC actually means, why people are into it, and how to start building a carry that works for your life.",
    date: '2026-02-14',
    readTime: '6 min read',
    tags: ['beginner', 'guide', 'EDC basics'],
  },
  {
    slug: 'edc-pocket-dump-ideas-2026',
    title: 'EDC Pocket Dump Ideas: What People Are Actually Carrying in 2026',
    description:
      "Forget the Instagram-perfect flatlay. Here's what real everyday carries look like right now — and some gear worth checking out.",
    date: '2026-02-11',
    readTime: '9 min read',
    tags: ['pocket dump', 'gear', 'inspiration'],
  },
];
