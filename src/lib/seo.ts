import type { Metadata } from "next";

export const SITE_URL = "https://bridenadvisory.com";
export const SITE_NAME = "Briden Advisory";

const OG_IMAGE = {
  url: `${SITE_URL}/og-image.png`,
  width: 1200,
  height: 630,
  alt: "Briden Advisory: I help small businesses scale with AI. AI consulting for small businesses in the Greater Toronto Area.",
};

type PageSeo = {
  // Page title without the site name; omit for the home page.
  title?: string;
  // Full title used as is, without the site-name template.
  absoluteTitle?: string;
  description: string;
  // Path starting with "/", for example "/services".
  path: string;
};

// Builds per-page metadata: description, canonical URL, and Open Graph
// and Twitter cards with the page's own title, description and URL.
export function pageMetadata({ title, absoluteTitle, description, path }: PageSeo): Metadata {
  const url = path === "/" ? SITE_URL : `${SITE_URL}${path}`;
  const fullTitle = absoluteTitle
    ? absoluteTitle
    : title
      ? `${title} | ${SITE_NAME}`
      : `${SITE_NAME} | AI Consulting for Small Businesses`;

  return {
    ...(absoluteTitle ? { title: { absolute: absoluteTitle } } : title ? { title } : {}),
    description,
    alternates: { canonical: url },
    openGraph: {
      title: fullTitle,
      description,
      url,
      siteName: SITE_NAME,
      locale: "en_CA",
      type: "website",
      images: [OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [OG_IMAGE.url],
    },
  };
}
