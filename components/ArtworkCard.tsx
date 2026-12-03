import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ARTWORKS, type Artwork } from "@/data/products";
import { formatPrice, cn } from "@/lib/utils";

const STATIC_SLUGS = new Set(ARTWORKS.map((item) => item.slug));

interface ArtworkCardProps {
  artwork: Artwork;
}

const AVAILABILITY_STYLES: Record<Artwork["availability"], string> = {
  Available: "bg-[#F7F4EE]/95 text-[#202020] border-[#202020]/15",
  "Made to Order": "bg-[#FFFFFF]/95 text-[#202020] border-[#B69A65]/50",
  Sold: "bg-[#151412]/90 text-[#F7F4EE] border-[#151412]",
};

export function ArtworkCard({ artwork }: ArtworkCardProps) {
  const formattedPrice = formatPrice(artwork.price, artwork.currency, artwork.priceOnRequest);
  const href = STATIC_SLUGS.has(artwork.slug)
    ? `/shop/${artwork.slug}/`
    : `/shop/view/?slug=${encodeURIComponent(artwork.slug)}`;

  return (
    <article className="group flex flex-col">
      <Link
        href={href}
        className="relative block border border-[#202020]/10 bg-[#FFFFFF] p-2.5 transition-all duration-500 group-hover:border-[#B69A65]/60 group-hover:shadow-[0_22px_50px_-24px_rgba(32,32,32,0.22)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B69A65]"
      >
        <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#E9E1D5]">
          <img
            src={artwork.images[0]}
            alt={`${artwork.name} — ${artwork.category} by Ruchik Chaudhari`}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#151412]/45 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          />
          <span
            className={cn(
              "absolute left-3.5 top-3.5 border px-3 py-1 text-[10px] font-medium uppercase tracking-[0.18em] backdrop-blur-xs",
              AVAILABILITY_STYLES[artwork.availability]
            )}
          >
            {artwork.availability}
          </span>
          <span
            aria-hidden="true"
            className="absolute bottom-3.5 right-3.5 inline-flex translate-y-2 items-center gap-1.5 bg-[#F7F4EE] px-3.5 py-2 text-[10px] font-medium uppercase tracking-[0.18em] text-[#202020] opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100"
          >
            <span>Inspect</span>
            <ArrowUpRight className="h-3 w-3 text-[#B69A65]" />
          </span>
        </div>
      </Link>

      <div className="mt-5 flex flex-1 flex-col justify-between px-1">
        <div>
          <div className="flex items-center justify-between gap-2">
            <p className="text-[10px] uppercase tracking-[0.22em] text-[#B69A65]">
              {artwork.category}
            </p>
            <span className="text-xs font-medium text-[#202020]">{formattedPrice}</span>
          </div>
          <h3 className="mt-2 font-serif text-2xl tracking-tight text-[#202020] sm:text-[1.7rem]">
            <Link
              href={href}
              className="transition-colors hover:text-[#5A5751]"
            >
              {artwork.name}
            </Link>
          </h3>
          <p className="mt-2.5 line-clamp-2 text-sm leading-relaxed text-[#5A5751]">
            {artwork.shortDescription}
          </p>
        </div>

        <div className="mt-5 flex items-center justify-between border-t border-[#202020]/10 pt-4">
          <Link
            href={href}
            className="inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.18em] text-[#202020] transition-colors hover:text-[#B69A65]"
          >
            <span>View Artwork</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}
