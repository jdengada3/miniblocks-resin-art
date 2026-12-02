"use client";

import { useMemo, useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { type ArtworkCategory } from "@/data/products";
import { ArtworkCard } from "@/components/ArtworkCard";
import { useLiveCatalog } from "@/components/LiveCatalogProvider";
import { cn } from "@/lib/utils";

const CATEGORIES: Array<"All" | ArtworkCategory> = [
  "All",
  "Ocean Resin Art",
  "Abstract Resin Art",
  "Geode Art",
  "Resin Clocks",
  "Resin Home Decor",
  "Customized Resin Creations",
];

type SortOption = "newest" | "popularity" | "price-asc" | "price-desc";

export function ShopCatalog() {
  const { artworks } = useLiveCatalog();
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get("category");

  const [selectedCategory, setSelectedCategory] = useState<"All" | ArtworkCategory>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState<SortOption>("newest");

  useEffect(() => {
    if (
      initialCategory &&
      CATEGORIES.includes(initialCategory as "All" | ArtworkCategory)
    ) {
      setSelectedCategory(initialCategory as "All" | ArtworkCategory);
    }
  }, [initialCategory]);

  const filteredArtworks = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const filtered = artworks.filter((item) => {
      const matchesCategory =
        selectedCategory === "All" || item.category === selectedCategory;
      const matchesQuery =
        !query ||
        item.name.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query) ||
        item.shortDescription.toLowerCase().includes(query) ||
        item.colorPalette.some((c) => c.toLowerCase().includes(query));
      return matchesCategory && matchesQuery;
    });

    return [...filtered].sort((a, b) => {
      if (sortBy === "newest") {
        return new Date(b.dateCreated).getTime() - new Date(a.dateCreated).getTime();
      }
      if (sortBy === "popularity") {
        return b.popularity - a.popularity;
      }
      const priceA = a.price ?? Number.MAX_SAFE_INTEGER;
      const priceB = b.price ?? Number.MAX_SAFE_INTEGER;
      return sortBy === "price-asc" ? priceA - priceB : priceB - priceA;
    });
  }, [artworks, selectedCategory, searchQuery, sortBy]);

  return (
    <div className="mx-auto max-w-7xl px-6 py-14 lg:px-12 lg:py-20">
      {/* Header */}
      <div className="border-b border-[#202020]/10 pb-10">
        <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#B69A65]">
          Curated Gallery
        </p>
        <h1 className="mt-3 font-serif text-4xl tracking-tight text-[#202020] sm:text-5xl lg:text-6xl">
          The Artwork Collection
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#5A5751]">
          Original resin paintings, mineral geodes, functional timepieces, and sculptural decor
          hand-poured by Ruchik Chaudhari. Enquire directly via WhatsApp for availability,
          commissioning, or private viewing.
        </p>
      </div>

      {/* Controls: Search & Sort */}
      <div className="mt-8 flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
        <div className="relative w-full lg:max-w-sm">
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#5A5751]"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search artworks, tones, or styles..."
            aria-label="Search artworks"
            className="w-full border border-[#202020]/20 bg-[#FFFFFF] py-3 pl-10 pr-10 text-sm text-[#202020] placeholder:text-[#5A5751]/70 focus:border-[#B69A65] focus:outline-none"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              aria-label="Clear search"
              className="absolute right-3 top-1/2 -translate-y-1/2 text-[#5A5751] hover:text-[#202020]"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        <div className="flex items-center gap-3">
          <SlidersHorizontal className="h-4 w-4 text-[#B69A65]" aria-hidden="true" />
          <label htmlFor="sort-select" className="text-xs uppercase tracking-[0.16em] text-[#5A5751]">
            Sort:
          </label>
          <select
            id="sort-select"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as SortOption)}
            className="border border-[#202020]/20 bg-[#FFFFFF] px-4 py-2.5 text-xs uppercase tracking-[0.12em] text-[#202020] focus:border-[#B69A65] focus:outline-none"
          >
            <option value="newest">Newest</option>
            <option value="popularity">Popularity</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
          </select>
        </div>
      </div>

      {/* Category Filter Pills */}
      <div
        role="tablist"
        aria-label="Filter artworks by category"
        className="mt-6 flex flex-wrap gap-2.5 border-b border-[#202020]/10 pb-8"
      >
        {CATEGORIES.map((category) => {
          const active = selectedCategory === category;
          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSelectedCategory(category)}
              className={cn(
                "border px-4 py-2 text-[11px] font-medium uppercase tracking-[0.16em] transition-colors",
                active
                  ? "border-[#202020] bg-[#202020] text-[#F7F4EE]"
                  : "border-[#202020]/15 bg-[#FFFFFF] text-[#5A5751] hover:border-[#202020]/40 hover:text-[#202020]"
              )}
            >
              {category}
            </button>
          );
        })}
      </div>

      {/* Results Count */}
      <div className="mt-6 flex items-center justify-between text-xs uppercase tracking-[0.16em] text-[#5A5751]">
        <span>
          Showing {filteredArtworks.length} {filteredArtworks.length === 1 ? "work" : "works"}
        </span>
        {(selectedCategory !== "All" || searchQuery) && (
          <button
            type="button"
            onClick={() => {
              setSelectedCategory("All");
              setSearchQuery("");
            }}
            className="underline decoration-[#B69A65] underline-offset-4 hover:text-[#202020]"
          >
            Reset Filters
          </button>
        )}
      </div>

      {/* Artwork Grid */}
      {filteredArtworks.length > 0 ? (
        <div className="mt-10 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {filteredArtworks.map((artwork) => (
            <ArtworkCard key={artwork.id} artwork={artwork} />
          ))}
        </div>
      ) : (
        <div className="mt-14 border border-[#202020]/10 bg-[#FFFFFF] px-6 py-16 text-center">
          <p className="font-serif text-2xl text-[#202020]">No matching artworks found</p>
          <p className="mt-2 text-sm text-[#5A5751]">
            Try clearing your search or explore another collection category.
          </p>
        </div>
      )}
    </div>
  );
}
