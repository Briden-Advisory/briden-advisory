import type { Metadata } from "next";
import Script from "next/script";
import { Toaster } from "sonner";
import "./globals.css";

const GA_MEASUREMENT_ID = "G-LXXF8H2W9S";

export const metadata: Metadata = {
  title: {
    default: "Chris Briden | Consulting for GTA Small and Medium Businesses: Sales, Marketing, Strategy and AI",
    template: "%s | Chris Briden",
  },
  description:
    "Chris Briden is a Vaughan-based consultant helping small and medium businesses across the Greater Toronto Area grow: practical AI, lead generation, a sales process that does not depend on the owner, and grounded business strategy. Fifteen years of enterprise sales leadership at BlackBerry, Red Hat, New Relic, CloudBees and Docker.",
  keywords: [
    "small business consultant GTA",
    "business consultant Vaughan",
    "AI for small business",
    "lead generation consultant",
    "sales process consulting",
    "fractional sales help",
    "Toronto small business growth",
    "Chris Briden",
  ],
  icons: {
    icon: [{ url: "/favicon.svg", type: "image/svg+xml" }],
  },
  openGraph: {
    title: "Chris Briden | Consulting for GTA Small and Medium Businesses",
    description:
      "Practical AI, lead generation, sales process and strategy help for small and medium businesses across the Greater Toronto Area, backed by fifteen years of enterprise sales leadership.",
    url: "https://jointhecarry.com",
    siteName: "Chris Briden Consulting",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Chris Briden | Consulting for GTA Small and Medium Businesses",
    description:
      "Practical AI, lead generation, sales process and strategy help for GTA small and medium businesses.",
  },
  verification: {
    google: "cDFlPVDQRnk01XtKzS3e5RA2HScHB-HVssCPKx3H-qg",
  },
};

// JSON-LD structured data
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Chris Briden",
  jobTitle: "Business Consultant",
  description:
    "Consultant to small and medium businesses in the Greater Toronto Area: practical AI, go-to-market and lead generation, sales process and business strategy. Fifteen years of enterprise B2B sales and leadership at BlackBerry, Red Hat, New Relic, CloudBees and Docker.",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Vaughan",
    addressRegion: "Ontario",
    addressCountry: "CA",
  },
  areaServed: "Greater Toronto Area",
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "Wilfrid Laurier University",
  },
  knowsAbout: [
    "Small business growth",
    "AI implementation for small business",
    "Lead generation",
    "Sales process design",
    "Go-to-market strategy",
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
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${GA_MEASUREMENT_ID}');
          `}
        </Script>
        {children}
        <Toaster position="bottom-right" richColors />
      </body>
    </html>
  );
}
