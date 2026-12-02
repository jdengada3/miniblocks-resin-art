import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ARTWORKS } from "@/data/products";
import { SITE_CONFIG } from "@/lib/config";
import { ArtworkDetailView } from "@/components/ArtworkDetailView";

interface ArtworkPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return ARTWORKS.map((artwork) => ({
    slug: artwork.slug,
  }));
}

export async function generateMetadata({ params }: ArtworkPageProps): Promise<Metadata> {
  const { slug } = await params;
  const artwork = ARTWORKS.find((item) => item.slug === slug);

  if (!artwork) {
    return {
      title: "Artwork Not Found",
    };
  }

  return {
    title: `${artwork.name} — ${artwork.category}`,
    description: artwork.shortDescription,
    openGraph: {
      title: `${artwork.name} | ${SITE_CONFIG.studioTitle}`,
      description: artwork.shortDescription,
      images: [
        {
          url: artwork.images[0],
          alt: `${artwork.name} by ${SITE_CONFIG.artistName}`,
        },
      ],
    },
  };
}

export default async function ArtworkDetailPage({ params }: ArtworkPageProps) {
  const { slug } = await params;
  const artwork = ARTWORKS.find((item) => item.slug === slug);

  if (!artwork) {
    notFound();
  }

  const productJsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: artwork.name,
    description: artwork.description,
    image: artwork.images.map((img) => `${SITE_CONFIG.siteUrl}${img}`),
    brand: {
      "@type": "Brand",
      name: SITE_CONFIG.studioTitle,
    },
    category: artwork.category,
    offers: artwork.price
      ? {
          "@type": "Offer",
          priceCurrency: artwork.currency,
          price: artwork.price,
          availability:
            artwork.availability === "Sold"
              ? "https://schema.org/OutOfStock"
              : "https://schema.org/InStock",
          url: `${SITE_CONFIG.siteUrl}/shop/${artwork.slug}/`,
        }
      : undefined,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
      />
      <ArtworkDetailView initialArtwork={artwork} slug={artwork.slug} />
    </>
  );
}
