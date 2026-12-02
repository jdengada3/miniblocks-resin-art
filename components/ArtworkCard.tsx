import Link from "next/link";
import { ARTWORKS, type Artwork } from "@/data/products";
import { formatPrice, cn } from "@/lib/utils";

const STATIC_SLUGS = new Set(ARTWORKS.map((item) => item.slug));

interface ArtworkCardProps {
  artwork: Artwork;
}

const AVAILABILITY_STYLES: Record<Artwork["availability"], string> = {
  Available: "bg-[#F7F4EE]/95 text-[#202020] border-[#202020]/15",
  "Made to Order": "bg-[#E9E1D5]/95 text-[#202020] border-[#B69A65]/40",
  Sold: "bg-[#202020]/90 text-[#F7F4EE] border-[#202020]",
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
        className="relative block aspect-[4/5] w-full overflow-hidden bg-[#E9E1D5] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B69A65]"
      >
        <img
          src={artwork.images[0]}
          alt={`${artwork.name} — ${artwork.category} by Ruchik Chaudhari`}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        />
        <span
          className={cn(
            "absolute left-4 top-4 border px-3 py-1 text-[10px] font-medium uppercase tracking-[0.18em]",
            AVAILABILITY_STYLES[artwork.availability]
          )}
        >
          {artwork.availability}
        </span>
      </Link>

      <div className="mt-5 flex flex-1 flex-col justify-between">
        <div>
          <p className="text-[10px] uppercase tracking-[0.2em] text-[#B69A65]">
            {artwork.category}
          </p>
          <div className="mt-1.5 flex items-baseline justify-between gap-4">
            <h3 className="font-serif text-2xl text-[#202020]">
              <Link
                href={href}
                className="transition-colors hover:text-[#5A5751]"
              >
                {artwork.name}
              </Link>
            </h3>
            <span className="shrink-0 text-sm font-medium text-[#202020]">{formattedPrice}</span>
          </div>
          <p className="mt-2.5 line-clamp-2 text-sm leading-relaxed text-[#5A5751]">
            {artwork.shortDescription}
          </p>
        </div>

        <div className="mt-5 border-t border-[#202020]/10 pt-4">
          <Link
            href={href}
            className="inline-flex items-center text-[11px] font-medium uppercase tracking-[0.18em] text-[#202020] transition-colors hover:text-[#B69A65]"
          >
            View Artwork
          </Link>
        </div>
      </div>
    </article>
  );
}
