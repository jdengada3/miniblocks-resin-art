import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal, ImageCurtain } from "@/components/MotionPrimitives";
import { SITE_CONFIG } from "@/lib/config";

export function ArtistStory() {
  return (
    <section className="paper-grain border-y border-[#202020]/10 bg-[#E9E1D5]/45">
      <div className="mx-auto max-w-7xl px-6 py-24 lg:px-12 lg:py-32">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <ImageCurtain>
              <div className="border border-[#202020]/15 bg-[#FFFFFF] p-3 shadow-[0_24px_60px_-24px_rgba(32,32,32,0.18)]">
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#E9E1D5]">
                  <img
                    src="/images/artist-studio.jpg"
                    alt="Inside the Mini Blocks resin art studio of Ruchik Chaudhari with dried roses, gold leaf, and cured resin blocks"
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="mt-3 flex items-center justify-between px-1 text-[11px] uppercase tracking-[0.18em] text-[#5A5751]">
                  <span>Studio Workbench · Vadodara</span>
                  <span className="text-[#B69A65]">Small-Batch Craft</span>
                </div>
              </div>
            </ImageCurtain>
          </div>

          <div className="lg:col-span-6">
            <Reveal>
              <p className="text-[11px] font-medium uppercase tracking-[0.26em] text-[#B69A65]">
                03 / Behind the Surface
              </p>
              <h2 className="mt-3 font-serif text-4xl tracking-tight text-[#202020] sm:text-5xl">
                Meet {SITE_CONFIG.artistName}
              </h2>
              <p className="mt-6 font-serif text-2xl italic leading-snug text-[#202020]/90">
                &ldquo;Working with liquid resin is a dialogue between intention and surrender.&rdquo;
              </p>
              <p className="mt-5 text-base leading-relaxed text-[#5A5751]">
                Every piece begins with a quiet story—preserving delicate rose petals, sacred
                motifs, handwritten dates, or mineral pigments suspended in optical-grade resin.
                Each layer is poured slowly across several days so light travels deep inside the
                work rather than sitting only on its surface.
              </p>
              <p className="mt-4 text-base leading-relaxed text-[#5A5751]">
                Crafted by hand at {SITE_CONFIG.studioTitle} in {SITE_CONFIG.studioLocation}, no
                two blocks or canvases can ever be repeated identically—each carries the exact
                temperature, stillness, and emotion of the moment it was poured.
              </p>

              <div className="mt-9">
                <Link
                  href="/about/"
                  className="group inline-flex items-center gap-3 border-b border-[#202020] pb-1.5 text-xs font-medium uppercase tracking-[0.18em] text-[#202020] transition-colors hover:border-[#B69A65] hover:text-[#B69A65]"
                >
                  <span>Read the Artist&apos;s Story</span>
                  <ArrowRight
                    className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
