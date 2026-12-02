"use client";

import { useLiveCatalog } from "@/components/LiveCatalogProvider";
import { ArtworkCard } from "@/components/ArtworkCard";
import { Reveal } from "@/components/MotionPrimitives";

export function FeaturedArtworksGrid() {
  const { artworks } = useLiveCatalog();
  const featuredArtworks = artworks.filter((item) => item.featured).slice(0, 4);

  return (
    <div className="mt-12 grid gap-x-8 gap-y-14 sm:grid-cols-2">
      {featuredArtworks.map((artwork, idx) => (
        <Reveal key={artwork.id} delay={idx * 0.06}>
          <ArtworkCard artwork={artwork} />
        </Reveal>
      ))}
    </div>
  );
}
