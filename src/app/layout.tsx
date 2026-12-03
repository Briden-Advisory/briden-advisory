import type { Metadata } from "next";
import Script from "next/script";
import { Toaster } from "sonner";
import "./globals.css";

const GA_MEASUREMENT_ID = "G-LXXF8H2W9S";

export const metadata: Metadata = {
  title: {
    default: "The Carry Collective — Gear Reviews & Buyer's Guides",
    template: "%s | The Carry Collective",
  },
  description:
    "Field notes on the gear you carry. Expert reviews and buyer's guides for EDC, bags, camping & outdoors, travel gear, tech carry, and rucking.",
  keywords: [
    "everyday carry",
    "EDC",
    "EDC reviews",
    "gear reviews",
    "carry culture",
    "backpack reviews",
    "travel carry",
    "rucking gear",
    "carry-on luggage",
    "sling bags",
    "pocket knife reviews",
    "flashlight reviews",
    "carry collective",
    "best EDC gear",
    "rucking community",
  ],
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "16x16 32x32" },
      { url: "/favicon.png", sizes: "32x32", type: "image/png" },
    ],
  },
  openGraph: {
    title: "The Carry Collective — Gear Reviews & Buyer's Guides",
    description:
      "Field notes on the gear you carry. Reviews and buyer's guides for EDC, bags, camping & outdoors, travel gear, tech carry, and rucking.",
    url: "https://jointhecarry.com",
    siteName: "The Carry Collective",
    type: "website",
    images: [
      {
        url: "https://jointhecarry.com/og-image.png",
        width: 1200,
        height: 630,
        alt: "The Carry Collective — Gear Reviews & Buyer's Guides",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "The Carry Collective — Gear Reviews & Buyer's Guides",
    description:
      "Field notes on the gear you carry. Reviews and buyer's guides for EDC, bags, camping & outdoors, travel gear, tech carry, and rucking.",
    images: ["https://jointhecarry.com/og-image.png"],
  },
  alternates: {
    canonical: "https://jointhecarry.com",
  },
  verification: {
    google: "cDFlPVDQRnk01XtKzS3e5RA2HScHB-HVssCPKx3H-qg",
  },
};

// JSON-LD structured data
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "The Carry Collective",
  url: "https://jointhecarry.com",
  logo: "https://jointhecarry.com/logo.png",
  description:
    "Field notes on the gear you carry. Expert reviews and buyer's guides for EDC, bags, camping & outdoors, travel gear, tech carry, and rucking.",
  sameAs: [
    "https://www.instagram.com/thecarrycollective/",
    "https://www.facebook.com/profile.php?id=61587984548075",
    "https://x.com/jointhecarry",
  ],
  foundingDate: "2024",
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "customer support",
    url: "https://jointhecarry.com",
  },
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "The Carry Collective",
  url: "https://jointhecarry.com",
  description:
    "Expert reviews and buyer's guides for EDC, bags, camping & outdoors, travel gear, tech carry, and rucking.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
      </head>
      <body className="bg-cream text-ink antialiased">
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
