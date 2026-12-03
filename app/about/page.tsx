import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SITE_CONFIG } from "@/lib/config";
import { Reveal, ImageCurtain } from "@/components/MotionPrimitives";
import { WhatsAppButton } from "@/components/WhatsAppButton";

export const metadata: Metadata = {
  title: "About the Artist",
  description:
    "Discover the artistic journey, creative process, and studio philosophy of independent resin artist Ruchik Chaudhari.",
};

const PROCESS_STAGES = [
  {
    step: "01",
    title: "Surface & Panel Preparation",
    detail:
      "Every artwork begins on seasoned, kiln-dried birch or custom-milled hardwood panels, sealed and primed to support multiple heavy resin pours without warping.",
  },
  {
    step: "02",
    title: "Mineral Pigment & Resin Blending",
    detail:
      "Archival UV-stabilized epoxy resin is measured with precision and tinted using earth oxides, translucent marine dyes, mica powders, and 24k gold leaf.",
  },
  {
    step: "03",
    title: "Layered Pouring & Heat Sculpting",
    detail:
      "Over 3 to 7 days, sequential translucent layers are poured, torched, and guided by hand so depth, seafoam cells, and metallic veins emerge naturally.",
  },
  {
    step: "04",
    title: "Curing & Gallery Finishing",
    detail:
      "Once cured dust-free, edges are hand-sanded and polished, hardware is mounted, and each work is signed before leaving the studio.",
  },
];

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-7xl px-6 py-14 lg:px-12 lg:py-24">
      {/* Meet the Artist */}
      <div className="grid items-center gap-12 border-b border-[#202020]/10 pb-20 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-6">
          <Reveal>
            <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#B69A65]">
              Meet the Artist
            </p>
            <h1 className="mt-4 font-serif text-4xl leading-[1.08] tracking-tight text-[#202020] sm:text-5xl lg:text-6xl">
              {SITE_CONFIG.artistName}
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-[#5A5751]">
              Independent resin artist creating contemporary coastal seascapes, mineral abstracts,
              and sculptural wall works that bring quiet permanence to modern interiors.
            </p>
            <p className="mt-4 text-base leading-relaxed text-[#5A5751]">
              Working from {SITE_CONFIG.studioTitle} in {SITE_CONFIG.studioLocation}, my practice
              sits at the intersection of fluid chemistry and contemplative design—capturing
              fleeting natural movement inside glass-clear archival resin.
            </p>
          </Reveal>
        </div>

        <div className="lg:col-span-6">
          <ImageCurtain>
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#E9E1D5]">
              <img
                src="/images/artist-studio.jpg"
                alt="Mini Blocks studio workbench with resin artwork in progress"
                className="h-full w-full object-cover"
              />
            </div>
          </ImageCurtain>
        </div>
      </div>

      {/* Story Behind the Art & Philosophy */}
      <div className="grid gap-12 border-b border-[#202020]/10 py-20 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <Reveal>
            <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#B69A65]">
              The Story &amp; Journey
            </p>
            <h2 className="mt-3 font-serif text-3xl tracking-tight text-[#202020] sm:text-4xl">
              Patience Written in Layers
            </h2>
          </Reveal>
        </div>
        <div className="space-y-6 text-base leading-relaxed text-[#5A5751] lg:col-span-7">
          <Reveal>
            <p>
              Resin cannot be rushed. Unlike traditional painting where a brushstroke stays exactly
              where placed, liquid resin continues to breathe, shift, and settle for hours after
              pouring. Learning to work with that unpredictability—knowing when to guide a wave
              and when to step back—transformed my artistic practice.
            </p>
            <p className="mt-5">
              What began as small coastal studies evolved into large-scale architectural diptychs,
              quartz geode sculptures, and tactile functional pieces. Every artwork is built slowly
              over multiple days of pouring, torching, and curing so that light travels deep into
              the surface rather than bouncing off the top.
            </p>
          </Reveal>
        </div>
      </div>

      {/* Creative Process */}
      <div className="border-b border-[#202020]/10 py-20">
        <Reveal>
          <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#B69A65]">
            Creative Process
          </p>
          <h2 className="mt-3 font-serif text-3xl tracking-tight text-[#202020] sm:text-4xl">
            From Raw Panel to Gallery Finish
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {PROCESS_STAGES.map((stage, idx) => (
            <Reveal key={stage.step} delay={idx * 0.06}>
              <div className="border-t border-[#202020]/20 pt-6">
                <span className="font-serif text-2xl text-[#B69A65]">{stage.step}</span>
                <h3 className="mt-3 font-serif text-2xl text-[#202020]">{stage.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-[#5A5751]">{stage.detail}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Behind the Scenes Studio Photography + CTA */}
      <div className="pt-20">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="grid grid-cols-2 gap-4 lg:col-span-7">
            <div className="aspect-[4/5] overflow-hidden bg-[#E9E1D5]">
              <img
                src="/images/artwork-detail-1.jpg"
                alt="Macro detail of layered resin, preserved petals, and 24k gold leaf"
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="aspect-[4/5] overflow-hidden bg-[#E9E1D5]">
              <img
                src="/images/collection-custom.jpg"
                alt="Handcrafted floral and gold foil resin keepsake displayed on a brass stand"
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-5 lg:pl-6">
            <Reveal>
              <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#B69A65]">
                Studio Dialogue
              </p>
              <h2 className="mt-3 font-serif text-3xl tracking-tight text-[#202020] sm:text-4xl">
                Every Piece Begins With a Conversation
              </h2>
              <p className="mt-5 text-base leading-relaxed text-[#5A5751]">
                Whether you are drawn to an existing work in the gallery or envisioning a custom
                commission for your home, you can speak directly with Ruchik on WhatsApp.
              </p>
              <div className="mt-8 flex flex-col gap-3.5 sm:flex-row">
                <WhatsAppButton label="Message on WhatsApp" intent="general" variant="primary" />
                <Link
                  href="/shop/"
                  className="inline-flex items-center justify-center gap-2 border border-[#202020]/25 px-6 py-3.5 text-xs uppercase tracking-[0.18em] text-[#202020] transition-colors hover:border-[#202020]"
                >
                  <span>Explore Works</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </div>
  );
}
