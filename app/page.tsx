import Link from "next/link";
import { ArrowRight, Instagram } from "lucide-react";
import { Hero } from "@/components/Hero";
import { ExhibitionMarquee, Reveal } from "@/components/MotionPrimitives";
import { ArtistManifesto } from "@/components/ArtistManifesto";
import { FeaturedCollection } from "@/components/FeaturedCollection";
import { FeaturedArtworksGrid } from "@/components/FeaturedArtworksGrid";
import { ArtistStory } from "@/components/ArtistStory";
import { Testimonials } from "@/components/Testimonials";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { SITE_CONFIG } from "@/lib/config";

const SOCIAL_GALLERY = [
  {
    src: "/images/artwork-detail-1.jpg",
    alt: "Macro detail of 24k gold leaf and preserved rose petals suspended in crystal-clear resin",
    caption: "Optical clarity & 24k gold leaf",
  },
  {
    src: "/images/collection-abstract.jpg",
    alt: "Fluid warm ivory and charcoal abstract resin study on travertine",
    caption: "Mineral pigment equilibrium",
  },
  {
    src: "/images/artist-studio.jpg",
    alt: "Golden-hour sunlight across the Mini Blocks studio workbench in Vadodara",
    caption: "Golden hour in the studio",
  },
  {
    src: "/images/collection-ocean.jpg",
    alt: "Layered turquoise and Prussian blue coastal resin study",
    caption: "Coastal depth & seafoam",
  },
];

export default function HomePage() {
  return (
    <>
      <Hero />

      <ExhibitionMarquee />

      <ArtistManifesto />

      <FeaturedCollection />

      {/* Featured Artwork Section */}
      <section className="border-t border-[#202020]/10 bg-[#FFFFFF]">
        <div className="mx-auto max-w-7xl px-6 py-24 lg:px-12 lg:py-32">
          <Reveal>
            <div className="flex flex-col justify-between gap-6 border-b border-[#202020]/10 pb-10 md:flex-row md:items-end">
              <div>
                <p className="text-[11px] font-medium uppercase tracking-[0.26em] text-[#B69A65]">
                  02 / Selected Works
                </p>
                <h2 className="mt-3 font-serif text-4xl tracking-tight text-[#202020] sm:text-5xl lg:text-6xl">
                  Featured Artwork
                </h2>
              </div>
              <Link
                href="/shop/"
                className="group inline-flex items-center gap-2.5 text-xs font-medium uppercase tracking-[0.18em] text-[#202020] transition-colors hover:text-[#B69A65]"
              >
                <span>View Full Collection</span>
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </Reveal>

          <FeaturedArtworksGrid />
        </div>
      </section>

      <ArtistStory />

      {/* Custom Artwork Commission Section */}
      <section className="relative overflow-hidden border-b border-[#202020]/10 bg-[#151412] text-[#F7F4EE]">
        <div className="mx-auto max-w-7xl px-6 py-24 lg:px-12 lg:py-32">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-7">
              <Reveal>
                <p className="text-[11px] font-medium uppercase tracking-[0.26em] text-[#B69A65]">
                  Bespoke Commissions
                </p>
                <h2 className="mt-3 font-serif text-4xl tracking-tight text-[#F7F4EE] sm:text-5xl lg:text-6xl">
                  Commission a Piece{" "}
                  <span className="italic font-light text-[#E9E1D5]/80">
                    Tailored to Your Story
                  </span>
                </h2>
                <p className="mt-6 max-w-xl text-base leading-relaxed text-[#E9E1D5]/80">
                  From preserving wedding roses and milestone dates inside sculptural memory blocks
                  to creating expansive multi-panel resin artworks for quiet interiors, every
                  commission is shaped around your story and light.
                </p>

                <ol className="mt-10 grid gap-6 border-t border-[#F7F4EE]/15 pt-8 sm:grid-cols-3">
                  <li>
                    <span className="text-[11px] uppercase tracking-[0.2em] text-[#B69A65]">
                      01 / Conversation
                    </span>
                    <p className="mt-2 text-sm leading-relaxed text-[#E9E1D5]/85">
                      Share your inspiration, flowers, wall dimensions, or palette on WhatsApp.
                    </p>
                  </li>
                  <li>
                    <span className="text-[11px] uppercase tracking-[0.2em] text-[#B69A65]">
                      02 / Studio Pouring
                    </span>
                    <p className="mt-2 text-sm leading-relaxed text-[#E9E1D5]/85">
                      Concept approval followed by multi-layer curing and 24k gold detailing.
                    </p>
                  </li>
                  <li>
                    <span className="text-[11px] uppercase tracking-[0.2em] text-[#B69A65]">
                      03 / Heirloom Arrival
                    </span>
                    <p className="mt-2 text-sm leading-relaxed text-[#E9E1D5]/85">
                      Carefully cushioned gallery packaging delivered safely across India &amp;
                      beyond.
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
                <div className="border border-[#F7F4EE]/15 bg-[#201E1B] p-3">
                  <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#2c2a27]">
                    <img
                      src="/images/collection-custom.jpg"
                      alt="Bespoke floral and gold leaf resin keepsake commission"
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <Testimonials />

      {/* Instagram / Studio Moments Gallery */}
      <section className="border-t border-[#202020]/10 bg-[#E9E1D5]/35">
        <div className="mx-auto max-w-7xl px-6 py-24 lg:px-12 lg:py-28">
          <Reveal>
            <div className="flex flex-col justify-between gap-6 pb-12 sm:flex-row sm:items-end">
              <div>
                <p className="text-[11px] font-medium uppercase tracking-[0.26em] text-[#B69A65]">
                  05 / Studio Journal
                </p>
                <h2 className="mt-3 font-serif text-3xl tracking-tight text-[#202020] sm:text-5xl">
                  Behind the Scenes
                </h2>
              </div>
              <a
                href={SITE_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 border border-[#202020]/25 bg-[#FFFFFF] px-5 py-3 text-xs font-medium uppercase tracking-[0.18em] text-[#202020] transition-colors hover:border-[#202020] hover:bg-[#202020] hover:text-[#F7F4EE]"
              >
                <Instagram className="h-4 w-4" aria-hidden="true" />
                <span>@miniblocks.in</span>
              </a>
            </div>
          </Reveal>

          <div className="grid grid-cols-2 gap-5 lg:grid-cols-4 lg:gap-7">
            {SOCIAL_GALLERY.map((item, idx) => (
              <Reveal key={item.caption} delay={idx * 0.05}>
                <a
                  href={SITE_CONFIG.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group block"
                >
                  <div className="border border-[#202020]/10 bg-[#FFFFFF] p-2 transition-colors duration-300 group-hover:border-[#B69A65]/60">
                    <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#E9E1D5]">
                      <img
                        src={item.src}
                        alt={item.alt}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                    </div>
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
