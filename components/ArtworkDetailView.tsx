"use client";

import Link from "next/link";
import { ArrowLeft, CheckCircle2, Sparkles } from "lucide-react";
import type { Artwork } from "@/data/products";
import { SITE_CONFIG } from "@/lib/config";
import { formatPrice } from "@/lib/utils";
import { ArtworkGallery } from "@/components/ArtworkGallery";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { ArtworkCard } from "@/components/ArtworkCard";
import { useLiveCatalog } from "@/components/LiveCatalogProvider";

interface ArtworkDetailViewProps {
  initialArtwork?: Artwork;
  slug: string;
}

export function ArtworkDetailView({ initialArtwork, slug }: ArtworkDetailViewProps) {
  const { artworks, loading } = useLiveCatalog();
  const liveArtwork = artworks.find((item) => item.slug === slug);
  const artwork = liveArtwork || initialArtwork;

  if (!artwork) {
    return (
      <div className="mx-auto max-w-4xl px-6 py-28 text-center lg:px-12">
        <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#B69A65]">
          {loading ? "Loading Artwork" : "Artwork Not Found"}
        </p>
        <h1 className="mt-4 font-serif text-4xl text-[#202020]">
          {loading ? "Fetching from Studio Catalog..." : "This artwork could not be found."}
        </h1>
        <div className="mt-8">
          <Link
            href="/shop/"
            className="inline-flex items-center gap-2 border border-[#202020]/25 px-6 py-3 text-xs uppercase tracking-[0.18em] text-[#202020] hover:bg-[#202020] hover:text-[#F7F4EE]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Collection</span>
          </Link>
        </div>
      </div>
    );
  }

  const formattedPrice = formatPrice(artwork.price, artwork.currency, artwork.priceOnRequest);
  const relatedArtworks = artworks.filter((item) => item.slug !== artwork.slug).slice(0, 3);

  return (
    <>
      <div className="mx-auto max-w-7xl px-6 pb-28 pt-10 lg:px-12 lg:pb-24 lg:pt-14">
        <Link
          href="/shop/"
          className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-[#5A5751] transition-colors hover:text-[#202020]"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Back to Collection</span>
        </Link>

        <div className="mt-8 grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <ArtworkGallery images={artwork.images} artworkName={artwork.name} />
          </div>

          <div className="lg:col-span-5">
            <div className="flex items-center justify-between gap-4 border-b border-[#202020]/10 pb-5">
              <span className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#B69A65]">
                {artwork.category}
              </span>
              <span className="border border-[#202020]/20 bg-[#FFFFFF] px-3 py-1 text-[10px] font-medium uppercase tracking-[0.16em] text-[#202020]">
                {artwork.availability}
              </span>
            </div>

            <h1 className="mt-6 font-serif text-4xl tracking-tight text-[#202020] sm:text-5xl">
              {artwork.name}
            </h1>

            <p className="mt-4 font-serif text-2xl text-[#202020]">{formattedPrice}</p>

            <p className="mt-6 text-base leading-relaxed text-[#5A5751]">
              {artwork.description}
            </p>

            <div className="mt-8 flex flex-col gap-3">
              <WhatsAppButton
                label="Enquire on WhatsApp"
                intent="enquiry"
                artworkName={artwork.name}
                artworkSlug={artwork.slug}
                variant="primary"
                fullWidth
              />
              <WhatsAppButton
                label="Order This Artwork"
                intent="order"
                artworkName={artwork.name}
                artworkSlug={artwork.slug}
                variant="outline"
                fullWidth
              />
            </div>

            <dl className="mt-10 divide-y divide-[#202020]/10 border-y border-[#202020]/10 text-sm">
              <div className="grid grid-cols-3 gap-4 py-4">
                <dt className="text-xs uppercase tracking-[0.14em] text-[#5A5751]">Dimensions</dt>
                <dd className="col-span-2 text-[#202020]">{artwork.dimensions}</dd>
              </div>
              <div className="grid grid-cols-3 gap-4 py-4">
                <dt className="text-xs uppercase tracking-[0.14em] text-[#5A5751]">Materials</dt>
                <dd className="col-span-2 text-[#202020]">{artwork.materials}</dd>
              </div>
              <div className="grid grid-cols-3 gap-4 py-4">
                <dt className="text-xs uppercase tracking-[0.14em] text-[#5A5751]">
                  Color Palette
                </dt>
                <dd className="col-span-2 flex flex-wrap gap-2">
                  {artwork.colorPalette.map((tone) => (
                    <span
                      key={tone}
                      className="border border-[#202020]/15 bg-[#FFFFFF] px-2.5 py-1 text-xs text-[#202020]"
                    >
                      {tone}
                    </span>
                  ))}
                </dd>
              </div>
              <div className="grid grid-cols-3 gap-4 py-4">
                <dt className="text-xs uppercase tracking-[0.14em] text-[#5A5751]">Finishing</dt>
                <dd className="col-span-2 text-[#202020]">{artwork.finishing}</dd>
              </div>
              <div className="grid grid-cols-3 gap-4 py-4">
                <dt className="text-xs uppercase tracking-[0.14em] text-[#5A5751]">
                  Customization
                </dt>
                <dd className="col-span-2 text-[#202020]">{artwork.customization}</dd>
              </div>
            </dl>

            <div className="mt-6 space-y-2.5 text-xs text-[#5A5751]">
              <p className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-[#B69A65]" aria-hidden="true" />
                <span>Signed by {SITE_CONFIG.artistName} with certificate of originality</span>
              </p>
              <p className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-[#B69A65]" aria-hidden="true" />
                <span>Custom gallery crating for safe domestic &amp; international transit</span>
              </p>
            </div>
          </div>
        </div>

        <section className="mt-24 border-t border-[#202020]/10 pt-16">
          <div className="flex items-end justify-between pb-8">
            <div>
              <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#B69A65]">
                Continue Exploring
              </p>
              <h2 className="mt-2 font-serif text-3xl text-[#202020] sm:text-4xl">
                More from the Studio
              </h2>
            </div>
            <Link
              href="/shop/"
              className="text-xs uppercase tracking-[0.18em] text-[#202020] underline decoration-[#B69A65] underline-offset-4"
            >
              View All
            </Link>
          </div>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {relatedArtworks.map((item) => (
              <ArtworkCard key={item.id} artwork={item} />
            ))}
          </div>
        </section>
      </div>

      <div className="fixed bottom-0 left-0 right-0 z-30 border-t border-[#202020]/15 bg-[#F7F4EE]/95 px-4 py-3 backdrop-blur-sm lg:hidden">
        <div className="flex items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="truncate font-serif text-base text-[#202020]">{artwork.name}</p>
            <p className="text-xs text-[#5A5751]">{formattedPrice}</p>
          </div>
          <WhatsAppButton
            label="Enquire"
            intent="enquiry"
            artworkName={artwork.name}
            artworkSlug={artwork.slug}
            variant="primary"
            className="shrink-0 px-5 py-2.5"
          />
        </div>
      </div>
    </>
  );
}
