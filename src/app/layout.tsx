import type { Metadata } from "next";
import { Toaster } from "sonner";
import "./globals.css";
import PlausibleAnalytics from "@/components/PlausibleAnalytics";

export const metadata: Metadata = {
  metadataBase: new URL("https://bridenadvisory.com"),
  title: {
    default: "Briden Advisory | AI Consulting for Small Businesses",
    template: "%s | Briden Advisory",
  },
  description:
    "AI consulting for GTA small businesses, from Chris Briden in Vaughan: missed calls, booking, follow-up and reviews, handled. Published prices from C$500.",
  keywords: [
    "AI for small business GTA",
    "AI voice assistant for trades",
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
      "Missed calls, booking, follow-up and reviews for small businesses across the Greater Toronto Area, built with you and managed by us. Published prices from C$500.",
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
      "Missed calls, booking, follow-up and reviews for GTA small businesses, built with you and managed by us.",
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
    "AI consulting for trades, home services and other appointment-based small businesses in the Greater Toronto Area: CRM, booking, follow-up automations, review engines and AI voice assistants, built with you and managed by us. Founded by Chris Briden, whose background is twenty years of enterprise B2B sales and leadership at BlackBerry, Red Hat, New Relic, Datadog, CloudBees and Docker.",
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
    "AI voice assistants",
    "CRM and booking systems",
    "Follow-up automation",
    "Online reviews",
    "Small business growth",
  ],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Ways to work together",
    itemListElement: [
      {
        "@type": "Offer",
        name: "Fix a Leak",
        url: "https://bridenadvisory.com/services/fix-a-leak",
        description: "C$500 diagnostic with a written fix list; single-system sprints start at C$750.",
        priceSpecification: { "@type": "PriceSpecification", price: 500, priceCurrency: "CAD" },
      },
      {
        "@type": "Offer",
        name: "The Digital Arm",
        url: "https://bridenadvisory.com/services/digital-arm",
        description:
          "C$1,500 to build, then C$650 a month, month to month; C$585 a month with a 12-month commitment.",
        priceSpecification: [
          { "@type": "PriceSpecification", price: 1500, priceCurrency: "CAD" },
          { "@type": "UnitPriceSpecification", price: 650, priceCurrency: "CAD", unitText: "MONTH" },
        ],
      },
      {
        "@type": "Offer",
        name: "One Front Door",
        url: "https://bridenadvisory.com/services/one-front-door",
        description: "C$3,500 to build, then C$1,200 a month.",
        priceSpecification: [
          { "@type": "PriceSpecification", price: 3500, priceCurrency: "CAD" },
          { "@type": "UnitPriceSpecification", price: 1200, priceCurrency: "CAD", unitText: "MONTH" },
        ],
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
