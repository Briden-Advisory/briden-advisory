import type { Metadata } from "next";
import { Toaster } from "sonner";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Briden Advisory | Consulting for GTA Small and Medium Businesses: Sales, Marketing, Strategy and AI",
    template: "%s | Briden Advisory",
  },
  description:
    "Briden Advisory is Chris Briden's Vaughan-based consulting practice, helping small and medium businesses across the Greater Toronto Area grow: practical AI, lead generation, a sales process that does not depend on the owner, and grounded business strategy. Fifteen years of enterprise sales leadership at BlackBerry, Red Hat, New Relic, Datadog, CloudBees and Docker.",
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
    title: "Briden Advisory | Consulting for GTA Small and Medium Businesses",
    description:
      "Practical AI, lead generation, sales process and strategy help for small and medium businesses across the Greater Toronto Area, backed by fifteen years of enterprise sales leadership.",
    url: "https://bridenadvisory.com",
    siteName: "Briden Advisory",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Briden Advisory | Consulting for GTA Small and Medium Businesses",
    description:
      "Practical AI, lead generation, sales process and strategy help for GTA small and medium businesses.",
  },
};

// JSON-LD structured data
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "Briden Advisory",
  url: "https://bridenadvisory.com",
  description:
    "Consulting for small and medium businesses in the Greater Toronto Area: practical AI, go-to-market and lead generation, sales process and business strategy. Founded by Chris Briden, whose background is fifteen years of enterprise B2B sales and leadership at BlackBerry, Red Hat, New Relic, Datadog, CloudBees and Docker.",
  founder: {
    "@type": "Person",
    name: "Chris Briden",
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
  knowsAbout: [
    "Small business growth",
    "AI implementation for small business",
    "Lead generation",
    "Sales process design",
    "Go-to-market strategy",
    "Public sector selling and RFP responses",
    "Technology procurement and vendor negotiation",
    "Enterprise sales",
    "MEDDPICC",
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
        {children}
        <Toaster position="bottom-right" richColors />
      </body>
    </html>
  );
}
