import { Reveal } from "@/components/MotionPrimitives";
import { WhatsAppButton } from "@/components/WhatsAppButton";

const COLLECTOR_NOTES = [
  {
    quote:
      "The depth in the ocean layers shifts completely from morning sunlight to evening lamps. It anchors our entire living room.",
    context: "Private Residence, Mumbai",
    piece: "Custom Ocean Resin Triptych",
  },
  {
    quote:
      "Working directly with Ruchik on WhatsApp to match our travertine and brass palette made the commissioning process effortless.",
    context: "Interior Architecture Studio, Pune",
    piece: "Bespoke Champagne & Ivory Diptych",
  },
  {
    quote:
      "The quartz crystal detailing and hand-gilded edge feel sculptural up close—far beyond what photographs can capture.",
    context: "Private Collection, Bengaluru",
    piece: "Obsidian Quartz Geode",
  },
];

export function Testimonials() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-20 lg:px-12 lg:py-28">
      <Reveal>
        <div className="flex flex-col justify-between gap-6 border-b border-[#202020]/10 pb-8 md:flex-row md:items-end">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#B69A65]">
              Collector Reflections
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

      <div className="mt-12 grid gap-8 md:grid-cols-3">
        {COLLECTOR_NOTES.map((item, idx) => (
          <Reveal key={item.context} delay={idx * 0.08}>
            <blockquote className="flex h-full flex-col justify-between border border-[#202020]/10 bg-[#FFFFFF] p-8">
              <p className="font-serif text-xl leading-relaxed text-[#202020]">
                &ldquo;{item.quote}&rdquo;
              </p>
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
