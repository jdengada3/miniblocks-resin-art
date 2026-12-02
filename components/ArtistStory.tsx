import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal, ImageCurtain } from "@/components/MotionPrimitives";
import { SITE_CONFIG } from "@/lib/config";

export function ArtistStory() {
  return (
    <section className="border-y border-[#202020]/10 bg-[#E9E1D5]/40">
      <div className="mx-auto max-w-7xl px-6 py-20 lg:px-12 lg:py-28">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <ImageCurtain>
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#E9E1D5]">
                <img
                  src="/images/artist-studio.png"
                  alt="Inside the resin art studio of Ruchik Chaudhari with pigments and a work-in-progress panel"
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
            </ImageCurtain>
          </div>

          <div className="lg:col-span-6">
            <Reveal>
              <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#B69A65]">
                Behind the Surface
              </p>
              <h2 className="mt-3 font-serif text-4xl tracking-tight text-[#202020] sm:text-5xl">
                Meet {SITE_CONFIG.artistName}
              </h2>
              <p className="mt-6 text-base leading-relaxed text-[#5A5751]">
                Working with liquid resin is a dialogue between intention and surrender. Every pour
                begins with raw mineral pigments, heat, and patience—guiding fluid layers across
                seasoned wood until they settle into glass-like stillness.
              </p>
              <p className="mt-4 text-base leading-relaxed text-[#5A5751]">
                Inspired by coastal horizons, geological strata, and quiet architectural spaces,
                each piece is crafted slowly over multiple curing days so it lives harmoniously in
                modern interiors.
              </p>

              <div className="mt-8">
                <Link
                  href="/about/"
                  className="inline-flex items-center gap-3 border-b border-[#202020] pb-1.5 text-xs font-medium uppercase tracking-[0.18em] text-[#202020] transition-colors hover:border-[#B69A65] hover:text-[#B69A65]"
                >
                  <span>Read the Artist&apos;s Story</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
