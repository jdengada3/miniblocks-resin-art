import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { FloatingWhatsApp } from "@/components/WhatsAppButton";
import { LiveCatalogProvider } from "@/components/LiveCatalogProvider";
import { ScrollProgressBar } from "@/components/MotionPrimitives";
import { SITE_CONFIG } from "@/lib/config";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.siteUrl),
  title: {
    default: `${SITE_CONFIG.studioTitle} — ${SITE_CONFIG.tagline} | ${SITE_CONFIG.artistName}`,
    template: `%s | ${SITE_CONFIG.studioTitle}`,
  },
  description: SITE_CONFIG.description,
  keywords: [
    "Ruchik Chaudhari",
    "Resin Art",
    "Ocean Resin Art",
    "Abstract Resin Art",
    "Geode Art",
    "Resin Clocks",
    "Custom Resin Commissions",
    "Luxury Wall Art India",
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_CONFIG.siteUrl,
    siteName: SITE_CONFIG.studioTitle,
    title: `${SITE_CONFIG.artistName} — ${SITE_CONFIG.tagline}`,
    description: SITE_CONFIG.description,
    images: [
      {
        url: "/images/hero-ocean-triptych.jpg",
        width: 1440,
        height: 900,
        alt: "Aegean Silence Resin Art by Ruchik Chaudhari",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_CONFIG.artistName} — ${SITE_CONFIG.tagline}`,
    description: SITE_CONFIG.description,
    images: ["/images/hero-ocean-triptych.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_CONFIG.studioTitle,
    url: SITE_CONFIG.siteUrl,
    founder: {
      "@type": "Person",
      name: SITE_CONFIG.artistName,
      jobTitle: "Independent Resin Artist",
    },
    email: SITE_CONFIG.email,
    sameAs: [SITE_CONFIG.instagramUrl, SITE_CONFIG.pinterestUrl],
    address: {
      "@type": "PostalAddress",
      addressLocality: SITE_CONFIG.studioLocation,
    },
  };

  return (
    <html lang="en" className={`${cormorant.variable} ${jakarta.variable}`}>
      <body className="flex min-h-screen flex-col bg-[#F7F4EE] text-[#202020] antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <LiveCatalogProvider>
          <ScrollProgressBar />
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <FloatingWhatsApp />
        </LiveCatalogProvider>
      </body>
    </html>
  );
}
