import { Reveal } from "@/components/MotionPrimitives";
import { WhatsAppButton } from "@/components/WhatsAppButton";

const COLLECTOR_NOTES = [
  {
    index: "01",
    quote:
      "The depth in the ocean layers shifts completely from morning sunlight to evening lamps. It anchors our entire living room.",
    context: "Private Residence, Mumbai",
    piece: "Custom Ocean Resin Triptych",
  },
  {
    index: "02",
    quote:
      "Working directly with Ruchik on WhatsApp to preserve our wedding blooms inside a keepsake block felt deeply personal and effortless.",
    context: "Private Commission, Vadodara",
    piece: "Custom Floral Memory Block",
  },
  {
    index: "03",
    quote:
      "The crystal border and hand-gilded gold detailing feel sculptural up close—far beyond what photographs can capture.",
    context: "Interior Collection, Bengaluru",
    piece: "Devotional & Geode Series",
  },
];

export function Testimonials() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-24 lg:px-12 lg:py-32">
      <Reveal>
        <div className="flex flex-col justify-between gap-6 border-b border-[#202020]/10 pb-10 md:flex-row md:items-end">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.26em] text-[#B69A65]">
              04 / Collector Reflections
            </p>
            <h2 className="mt-3 font-serif text-4xl tracking-tight text-[#202020] sm:text-5xl">
              Living With the Work
            </h2>
          </div>
          <WhatsAppButton
            label="Discuss Your Space"
            intent="custom"
            variant="outline"
          />
        </div>
      </Reveal>

      <div className="mt-14 grid gap-8 md:grid-cols-3">
        {COLLECTOR_NOTES.map((item, idx) => (
          <Reveal key={item.context} delay={idx * 0.08}>
            <blockquote className="flex h-full flex-col justify-between border border-[#202020]/10 bg-[#FFFFFF] p-8 transition-colors duration-300 hover:border-[#B69A65]/60 sm:p-9">
              <div>
                <span className="font-serif text-sm tracking-[0.2em] text-[#B69A65]">
                  {item.index}
                </span>
                <p className="mt-5 font-serif text-xl leading-relaxed text-[#202020]">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>
              <footer className="mt-8 border-t border-[#202020]/10 pt-5">
                <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#202020]">
                  {item.context}
                </p>
                <p className="mt-1 text-xs text-[#5A5751]">{item.piece}</p>
              </footer>
            </blockquote>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
