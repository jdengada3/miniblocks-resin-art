import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { COLLECTIONS } from "@/data/collections";
import { Reveal } from "@/components/MotionPrimitives";
import { cn } from "@/lib/utils";

export function FeaturedCollection() {
  return (
    <section id="collections" className="mx-auto max-w-7xl px-6 py-24 lg:px-12 lg:py-32">
      <Reveal>
        <div className="flex flex-col justify-between gap-6 border-b border-[#202020]/10 pb-10 md:flex-row md:items-end">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.26em] text-[#B69A65]">
              01 / Curated Disciplines
            </p>
            <h2 className="mt-3 font-serif text-4xl tracking-tight text-[#202020] sm:text-5xl lg:text-6xl">
              Featured Collections
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#5A5751]">
            Six distinct bodies of work—each exploring optical transparency, botanical preservation,
            mineral pigment, and hand-finished sculptural depth.
          </p>
        </div>
      </Reveal>

      {/* Asymmetrical Editorial Exhibition Layout */}
      <div className="mt-14 grid gap-x-8 gap-y-16 md:grid-cols-12">
        {COLLECTIONS.map((col, idx) => {
          // Architectural rhythm: 7/5, then 4/4/4 or 5/7 alternating visual weight
          const spanClass =
            idx === 0
              ? "md:col-span-7"
              : idx === 1
                ? "md:col-span-5 md:pt-12"
                : idx === 2
                  ? "md:col-span-5"
                  : idx === 3
                    ? "md:col-span-7 md:pt-10"
                    : idx === 4
                      ? "md:col-span-6"
                      : "md:col-span-6 md:pt-10";

          const aspectClass =
            idx === 0 || idx === 3 ? "aspect-[16/11]" : "aspect-[4/5]";

          const num = String(idx + 1).padStart(2, "0");

          return (
            <div key={col.id} className={spanClass}>
              <Reveal delay={idx * 0.04}>
                <Link
                  href={`/shop/?category=${encodeURIComponent(col.slug)}`}
                  className="group block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B69A65]"
                >
                  <div className="border border-[#202020]/10 bg-[#FFFFFF] p-2.5 transition-colors duration-500 group-hover:border-[#B69A65]/60">
                    <div
                      className={cn(
                        "relative w-full overflow-hidden bg-[#E9E1D5]",
                        aspectClass
                      )}
                    >
                      <img
                        src={col.image}
                        alt={col.alt}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                      />
                      <span className="absolute left-4 top-4 border border-[#F7F4EE]/30 bg-[#151412]/75 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.2em] text-[#F7F4EE] backdrop-blur-xs">
                        Series {num}
                      </span>
                    </div>
                  </div>

                  <div className="mt-5 flex items-start justify-between gap-4 border-b border-[#202020]/10 pb-4">
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.22em] text-[#B69A65]">
                        {col.subtitle}
                      </p>
                      <h3 className="mt-1.5 font-serif text-2xl text-[#202020] transition-colors group-hover:text-[#5A5751] sm:text-3xl">
                        {col.name}
                      </h3>
                    </div>
                    <span className="mt-2 inline-flex h-9 w-9 shrink-0 items-center justify-center border border-[#202020]/15 transition-all duration-300 group-hover:border-[#202020] group-hover:bg-[#202020] group-hover:text-[#F7F4EE]">
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </div>
                  <p className="mt-3 max-w-lg text-sm leading-relaxed text-[#5A5751]">
                    {col.description}
                  </p>
                </Link>
              </Reveal>
            </div>
          );
        })}
      </div>
    </section>
  );
}
