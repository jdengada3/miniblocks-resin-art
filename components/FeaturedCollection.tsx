import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { COLLECTIONS } from "@/data/collections";
import { Reveal } from "@/components/MotionPrimitives";

export function FeaturedCollection() {
  return (
    <section id="collections" className="mx-auto max-w-7xl px-6 py-20 lg:px-12 lg:py-28">
      <Reveal>
        <div className="flex flex-col justify-between gap-6 border-b border-[#202020]/10 pb-8 md:flex-row md:items-end">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#B69A65]">
              Curated Disciplines
            </p>
            <h2 className="mt-3 font-serif text-4xl tracking-tight text-[#202020] sm:text-5xl">
              Featured Collections
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#5A5751]">
            Six distinct bodies of work—each exploring transparency, mineral pigment, and
            hand-finished surface depth.
          </p>
        </div>
      </Reveal>

      <div className="mt-12 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        {COLLECTIONS.map((col, idx) => (
          <Reveal key={col.id} delay={idx * 0.05}>
            <Link
              href={`/shop/?category=${encodeURIComponent(col.slug)}`}
              className="group block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B69A65]"
            >
              <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#E9E1D5]">
                <img
                  src={col.image}
                  alt={col.alt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
              </div>
              <div className="mt-5 flex items-start justify-between gap-4 border-b border-[#202020]/10 pb-4">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.2em] text-[#B69A65]">
                    {col.subtitle}
                  </p>
                  <h3 className="mt-1.5 font-serif text-2xl text-[#202020] transition-colors group-hover:text-[#5A5751]">
                    {col.name}
                  </h3>
                </div>
                <ArrowUpRight
                  className="mt-2 h-4 w-4 shrink-0 text-[#5A5751] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#202020]"
                  aria-hidden="true"
                />
              </div>
              <p className="mt-3 text-sm leading-relaxed text-[#5A5751]">{col.description}</p>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
