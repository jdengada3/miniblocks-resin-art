import type { Metadata } from "next";
import { Reveal, ImageCurtain } from "@/components/MotionPrimitives";
import { WhatsAppButton } from "@/components/WhatsAppButton";

export const metadata: Metadata = {
  title: "Custom Orders & Commissions",
  description:
    "Commission bespoke resin artwork tailored to your wall dimensions, color palette, and interior architecture with Ruchik Chaudhari.",
};

const COMMISSION_STEPS = [
  {
    number: "01",
    title: "Share Your Inspiration",
    description:
      "Send photos of your space, wall measurements, or favorite artworks from our collection via WhatsApp.",
  },
  {
    number: "02",
    title: "Discuss Colors, Dimensions & Style",
    description:
      "Together we refine the exact panel size, orientation, resin style (ocean, abstract, or geode), and metallic accents.",
  },
  {
    number: "03",
    title: "Approve the Design Concept",
    description:
      "Receive a curated color-palette direction, timeline estimate, and transparent quotation before studio work begins.",
  },
  {
    number: "04",
    title: "Artwork Is Handcrafted",
    description:
      "Your piece is poured in multiple archival layers in the studio, with progress photographs shared at key stages.",
  },
  {
    number: "05",
    title: "Final Artwork Is Delivered",
    description:
      "After full curing and edge polishing, your commission is custom-crated and shipped ready to hang.",
  },
];

export default function CustomOrdersPage() {
  return (
    <div className="mx-auto max-w-7xl px-6 py-14 lg:px-12 lg:py-24">
      {/* Intro */}
      <div className="grid items-center gap-12 border-b border-[#202020]/10 pb-20 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-6">
          <Reveal>
            <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#B69A65]">
              Bespoke Commissions
            </p>
            <h1 className="mt-4 font-serif text-4xl leading-[1.08] tracking-tight text-[#202020] sm:text-5xl lg:text-6xl">
              Custom Resin Creations
            </h1>
            <p className="mt-6 text-base leading-relaxed text-[#5A5751]">
              A commissioned artwork is designed specifically for the proportions, light, and mood
              of your interior. From oversized statement diptychs to bespoke geode silhouettes and
              matched dining sets, every custom work is a one-of-one collaboration.
            </p>
            <div className="mt-8">
              <WhatsAppButton
                label="Start Your Custom Commission on WhatsApp"
                intent="custom"
                variant="primary"
              />
            </div>
          </Reveal>
        </div>

        <div className="lg:col-span-6">
          <ImageCurtain>
            <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#E9E1D5]">
              <img
                src="/images/collection-custom.png"
                alt="Custom champagne gold and pearl white resin diptych commissioned for a residence"
                className="h-full w-full object-cover"
              />
            </div>
          </ImageCurtain>
        </div>
      </div>

      {/* 5-Step Process */}
      <div className="py-20">
        <Reveal>
          <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#B69A65]">
            How It Works
          </p>
          <h2 className="mt-3 font-serif text-3xl tracking-tight text-[#202020] sm:text-4xl">
            Five Steps From Vision to Wall
          </h2>
        </Reveal>

        <div className="mt-12 divide-y divide-[#202020]/10 border-y border-[#202020]/10">
          {COMMISSION_STEPS.map((step, idx) => (
            <Reveal key={step.number} delay={idx * 0.05}>
              <div className="grid gap-4 py-8 md:grid-cols-12 md:items-baseline">
                <span className="font-serif text-2xl text-[#B69A65] md:col-span-2">
                  {step.number}
                </span>
                <h3 className="font-serif text-2xl text-[#202020] md:col-span-4">
                  {step.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#5A5751] md:col-span-6">
                  {step.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Bottom CTA Banner */}
      <Reveal>
        <div className="border border-[#202020]/15 bg-[#FFFFFF] p-10 text-center sm:p-16">
          <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#B69A65]">
            Direct Artist Consultation
          </p>
          <h2 className="mx-auto mt-3 max-w-xl font-serif text-3xl text-[#202020] sm:text-4xl">
            Ready to Discuss Your Custom Artwork?
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-[#5A5751]">
            Click below to open a direct WhatsApp conversation with Ruchik Chaudhari. Feel free to
            share a photo of your wall or your preferred color palette.
          </p>
          <div className="mt-8 flex justify-center">
            <WhatsAppButton
              label="Discuss Your Custom Artwork on WhatsApp"
              intent="custom"
              variant="gold"
            />
          </div>
        </div>
      </Reveal>
    </div>
  );
}
