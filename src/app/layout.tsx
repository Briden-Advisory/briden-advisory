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
    "AI consulting for small businesses across the Greater Toronto Area, from Chris Briden in Vaughan: practical AI, lead generation, sales process and strategy help.",
  keywords: [
    "small business consultant GTA",
    "business consultant Vaughan",
    "AI for small business",
    "lead generation consultant",
    "sales process consulting",
    "fractional sales help",
    "Toronto small business growth",
    "Briden Advisory",
    "Chris Briden",
  ],
  icons: {
    icon: [{ url: "/favicon.svg", type: "image/svg+xml" }],
  },
  openGraph: {
    title: "Briden Advisory | AI Consulting for Small Businesses",
    description:
      "Practical AI, lead generation, sales process and strategy help for small businesses across the Greater Toronto Area, backed by twenty years of enterprise sales leadership.",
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
      "Practical AI, lead generation, sales process and strategy help for GTA small businesses.",
    images: ["https://bridenadvisory.com/og-image.png"],
  },
};

// JSON-LD structured data
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "Briden Advisory",
  url: "https://bridenadvisory.com",
  description:
    "Consulting for trades, home services and other small businesses in the Greater Toronto Area: practical AI, go-to-market and lead generation, sales process and business strategy. Founded by Chris Briden, whose background is twenty years of enterprise B2B sales and leadership at BlackBerry, Red Hat, New Relic, Datadog, CloudBees and Docker.",
  founder: {
    "@type": "Person",
    name: "Chris Briden",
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
    "Small business growth",
    "AI implementation for small business",
    "Lead generation",
    "Sales process design",
    "Go-to-market strategy",
    "Public sector selling and RFP responses",
    "Technology procurement and vendor negotiation",
    "Enterprise sales",
  ],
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
