"use client";

import { useLiveCatalog } from "@/components/LiveCatalogProvider";
import { ArtworkCard } from "@/components/ArtworkCard";
import { Reveal } from "@/components/MotionPrimitives";
import { cn } from "@/lib/utils";

export function FeaturedArtworksGrid() {
  const { artworks } = useLiveCatalog();
  const featuredArtworks = artworks.filter((item) => item.featured).slice(0, 4);

  return (
    <div className="mt-14 grid gap-x-10 gap-y-16 md:grid-cols-2">
      {featuredArtworks.map((artwork, idx) => (
        <div
          key={artwork.id}
          className={cn(idx % 2 === 1 && "md:mt-16")}
        >
          <Reveal delay={idx * 0.06}>
            <ArtworkCard artwork={artwork} />
          </Reveal>
        </div>
      ))}
    </div>
  );
}
