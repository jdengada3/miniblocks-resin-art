import { Reveal } from "@/components/MotionPrimitives";
import { SITE_CONFIG } from "@/lib/config";

export function ArtistManifesto() {
  return (
    <section className="relative overflow-hidden bg-[#151412] text-[#F7F4EE]">
      {/* Subtle radial gallery light */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-[#B69A65]/10 blur-[120px]"
      />

      <div className="relative mx-auto max-w-7xl px-6 py-24 lg:px-12 lg:py-32">
        <Reveal>
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#F7F4EE]/10 pb-6 text-[11px] uppercase tracking-[0.26em] text-[#B69A65]">
            <span>Artist&apos;s Note — {SITE_CONFIG.artistName}</span>
            <span className="text-[#E9E1D5]/60">22.3072° N · 73.1812° E · Vadodara</span>
          </div>
        </Reveal>

        <div className="mt-14 grid gap-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <Reveal delay={0.05}>
              <h2 className="font-serif text-4xl font-light leading-[1.12] tracking-tight text-[#F7F4EE] sm:text-5xl lg:text-6xl">
                &ldquo;A flower fades in three days. A moment passes in a breath.{" "}
                <span className="italic text-[#B69A65]">
                  Resin lets us hold what we refuse to let go.
                </span>
                &rdquo;
              </h2>
            </Reveal>
          </div>

          <div className="lg:col-span-4">
            <Reveal delay={0.12}>
              <p className="text-sm leading-relaxed text-[#E9E1D5]/80">
                Every Mini Blocks piece begins with something deeply personal—a wedding rose, a
                childhood blessing, a quiet morning ritual, or the stillness of coastal tide. In
                the studio, liquid resin becomes a vessel for patience: seventy-two hours of slow
                curing, hand-torched clarity, and delicate 24k gold leaf placed one breath at a
                time.
              </p>
              <p className="mt-5 font-serif text-lg italic text-[#B69A65]">
                — {SITE_CONFIG.artistName}, Founder of {SITE_CONFIG.studioTitle}
              </p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
