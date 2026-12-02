import Link from "next/link";
import { ArrowRight, Instagram } from "lucide-react";
import { Hero } from "@/components/Hero";
import { FeaturedCollection } from "@/components/FeaturedCollection";
import { FeaturedArtworksGrid } from "@/components/FeaturedArtworksGrid";
import { ArtistStory } from "@/components/ArtistStory";
import { Testimonials } from "@/components/Testimonials";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { Reveal } from "@/components/MotionPrimitives";
import { SITE_CONFIG } from "@/lib/config";

const SOCIAL_GALLERY = [
  {
    src: "/images/artwork-detail-1.png",
    alt: "Close-up of translucent ocean resin layers and gold leaf flecks",
    caption: "Layered curing — Day 3",
  },
  {
    src: "/images/collection-abstract.png",
    alt: "Fluid ivory and charcoal abstract resin study",
    caption: "Mineral pigment flow",
  },
  {
    src: "/images/artist-studio.png",
    alt: "Morning light inside Ruchik Chaudhari's resin studio",
    caption: "In the studio",
  },
  {
    src: "/images/artwork-detail-2.png",
    alt: "Finished resin artwork hung in a minimalist interior",
    caption: "Installed work",
  },
];

export default function HomePage() {
  return (
    <>
      <Hero />

      <FeaturedCollection />

      {/* Featured Artwork Section */}
      <section className="border-t border-[#202020]/10 bg-[#FFFFFF]">
        <div className="mx-auto max-w-7xl px-6 py-20 lg:px-12 lg:py-28">
          <Reveal>
            <div className="flex flex-col justify-between gap-6 border-b border-[#202020]/10 pb-8 md:flex-row md:items-end">
              <div>
                <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#B69A65]">
                  Selected Works
                </p>
                <h2 className="mt-3 font-serif text-4xl tracking-tight text-[#202020] sm:text-5xl">
                  Featured Artwork
                </h2>
              </div>
              <Link
                href="/shop/"
                className="inline-flex items-center gap-2.5 text-xs font-medium uppercase tracking-[0.18em] text-[#202020] transition-colors hover:text-[#B69A65]"
              >
                <span>View Full Collection</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>

          <FeaturedArtworksGrid />
        </div>
      </section>

      <ArtistStory />

      {/* Custom Artwork Commission Section */}
      <section className="border-b border-[#202020]/10 bg-[#202020] text-[#F7F4EE]">
        <div className="mx-auto max-w-7xl px-6 py-20 lg:px-12 lg:py-28">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-7">
              <Reveal>
                <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#B69A65]">
                  Bespoke Commissions
                </p>
                <h2 className="mt-3 font-serif text-4xl tracking-tight text-[#F7F4EE] sm:text-5xl">
                  Commission a Piece Tailored to Your Space
                </h2>
                <p className="mt-6 max-w-xl text-base leading-relaxed text-[#E9E1D5]/80">
                  Whether anchoring a double-height foyer or complementing subtle lime-plaster
                  walls, bespoke commissions are designed around your exact dimensions, natural
                  lighting, and interior palette.
                </p>

                <ol className="mt-8 grid gap-4 border-t border-[#F7F4EE]/15 pt-8 sm:grid-cols-3">
                  <li>
                    <span className="text-[11px] uppercase tracking-[0.2em] text-[#B69A65]">
                      01 / Consultation
                    </span>
                    <p className="mt-2 text-sm text-[#E9E1D5]/85">
                      Share your wall dimensions, room photos, and palette inspiration.
                    </p>
                  </li>
                  <li>
                    <span className="text-[11px] uppercase tracking-[0.2em] text-[#B69A65]">
                      02 / Craftsmanship
                    </span>
                    <p className="mt-2 text-sm text-[#E9E1D5]/85">
                      Concept approval followed by multi-layer studio pouring &amp; curing.
                    </p>
                  </li>
                  <li>
                    <span className="text-[11px] uppercase tracking-[0.2em] text-[#B69A65]">
                      03 / Delivery
                    </span>
                    <p className="mt-2 text-sm text-[#E9E1D5]/85">
                      Custom-crated gallery packaging delivered ready to hang.
                    </p>
                  </li>
                </ol>

                <div className="mt-10 flex flex-wrap items-center gap-4">
                  <WhatsAppButton
                    label="Discuss Your Custom Artwork on WhatsApp"
                    intent="custom"
                    variant="gold"
                  />
                  <Link
                    href="/custom-orders/"
                    className="inline-flex items-center gap-2 border border-[#F7F4EE]/25 px-6 py-3.5 text-xs uppercase tracking-[0.18em] text-[#F7F4EE] transition-colors hover:border-[#F7F4EE]"
                  >
                    <span>Commission Process</span>
                  </Link>
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-5">
              <Reveal delay={0.1}>
                <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#2c2a27]">
                  <img
                    src="/images/collection-custom.png"
                    alt="Bespoke champagne gold and pearl white resin diptych commission"
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <Testimonials />

      {/* Instagram / Studio Moments Gallery */}
      <section className="border-t border-[#202020]/10 bg-[#E9E1D5]/30">
        <div className="mx-auto max-w-7xl px-6 py-20 lg:px-12 lg:py-24">
          <Reveal>
            <div className="flex flex-col justify-between gap-6 pb-10 sm:flex-row sm:items-end">
              <div>
                <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#B69A65]">
                  Studio Journal
                </p>
                <h2 className="mt-3 font-serif text-3xl tracking-tight text-[#202020] sm:text-4xl">
                  Behind the Scenes
                </h2>
              </div>
              <a
                href={SITE_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 border border-[#202020]/25 px-5 py-3 text-xs font-medium uppercase tracking-[0.18em] text-[#202020] transition-colors hover:border-[#202020] hover:bg-[#202020] hover:text-[#F7F4EE]"
              >
                <Instagram className="h-4 w-4" aria-hidden="true" />
                <span>Follow on Instagram</span>
              </a>
            </div>
          </Reveal>

          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6">
            {SOCIAL_GALLERY.map((item, idx) => (
              <Reveal key={item.caption} delay={idx * 0.05}>
                <a
                  href={SITE_CONFIG.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group block"
                >
                  <div className="relative aspect-square w-full overflow-hidden bg-[#E9E1D5]">
                    <img
                      src={item.src}
                      alt={item.alt}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                  </div>
                  <p className="mt-3 text-xs tracking-wide text-[#5A5751]">{item.caption}</p>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
