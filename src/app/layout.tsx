import type { Metadata } from "next";
import { Toaster } from "sonner";
import "./globals.css";
import PlausibleAnalytics from "@/components/PlausibleAnalytics";
import { CARE_PLAN, TIERS } from "@/lib/tiers";

export const metadata: Metadata = {
  metadataBase: new URL("https://bridenadvisory.com"),
  title: {
    default: "Briden Advisory | AI Consulting for Small Businesses",
    template: "%s | Briden Advisory",
  },
  description:
    "Your own AI assistant, set up and trained for your business: built in your accounts, on tools you own, by Chris Briden in Vaughan. Fixed published prices from C$1,000.",
  keywords: [
    "AI for small business GTA",
    "AI assistant setup for small business",
    "missed call text back Toronto",
    "small business automation Vaughan",
    "CRM and booking setup for trades",
    "Toronto small business growth",
    "Briden Advisory",
    "Chris Briden",
  ],
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon.svg", type: "image/svg+xml" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  openGraph: {
    title: "Briden Advisory | AI Consulting for Small Businesses",
    description:
      "Your own AI assistant, set up and trained for your business, built in your accounts on the platform that fits. No lock-in. Fixed published prices from C$1,000.",
    url: "https://bridenadvisory.com",
    siteName: "Briden Advisory",
    type: "website",
    images: [
      {
        url: "https://bridenadvisory.com/og-image.png",
        width: 1200,
        height: 630,
        alt: "Briden Advisory: I help small businesses scale with AI. AI consulting for small businesses in the Greater Toronto Area.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Briden Advisory | AI Consulting for Small Businesses",
    description:
      "Your own AI assistant, set up and trained for your business, built in your accounts on the platform that fits. No lock-in.",
    images: ["https://bridenadvisory.com/og-image.png"],
  },
};

// JSON-LD structured data
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": "https://bridenadvisory.com/#organization",
  name: "Briden Advisory",
  url: "https://bridenadvisory.com",
  logo: "https://bridenadvisory.com/apple-touch-icon.png",
  image: "https://bridenadvisory.com/og-image.png",
  description:
    "AI assistant setup for small businesses in the Greater Toronto Area: a working AI assistant, set up and trained for each business on the platform that fits (Muse, ChatGPT, Claude, Gemini or Grok), built in the client's own accounts, on tools they own. Founded by Chris Briden, whose background is twenty years of enterprise B2B sales and leadership at BlackBerry, Red Hat, New Relic, Datadog, CloudBees and Docker.",
  founder: {
    "@type": "Person",
    "@id": "https://bridenadvisory.com/about#chris-briden",
    name: "Chris Briden",
    url: "https://bridenadvisory.com/about",
    sameAs: ["https://www.linkedin.com/in/chrisbriden/"],
    jobTitle: "Business Consultant",
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "Wilfrid Laurier University",
    },
  },
  address: {
    "@type": "PostalAddress",
    addressLocality: "Vaughan",
    addressRegion: "Ontario",
    addressCountry: "CA",
  },
  areaServed: "Greater Toronto Area",
  sameAs: ["https://www.linkedin.com/in/chrisbriden/"],
  knowsAbout: [
    "AI implementation for small business",
    "AI assistant setup",
    "Email and calendar automation",
    "Quote follow-up",
    "Online reviews",
    "Small business growth",
  ],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Ways to work together",
    itemListElement: [
      ...TIERS.map((tier) => ({
        "@type": "Offer",
        name: tier.name,
        url: `https://bridenadvisory.com${tier.href}`,
        description: `${tier.price}, fixed. ${tier.descriptor}`,
        priceSpecification: { "@type": "PriceSpecification", price: tier.priceValue, priceCurrency: "CAD" },
      })),
      {
        "@type": "Offer",
        name: "Optional care plan",
        url: "https://bridenadvisory.com/services#upgrades",
        description: CARE_PLAN.lead,
        priceSpecification: {
          "@type": "UnitPriceSpecification",
          price: CARE_PLAN.priceValue,
          priceCurrency: "CAD",
          unitText: "MONTH",
        },
      },
    ],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en-CA">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="bg-paper text-ink antialiased">
        <PlausibleAnalytics />
        {children}
        <Toaster position="bottom-right" richColors />
      </body>
    </html>
  );
}
