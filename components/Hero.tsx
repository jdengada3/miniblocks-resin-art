"use client";

import Link from "next/link";
import { ArrowDown, ArrowRight } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { SITE_CONFIG } from "@/lib/config";

export function Hero() {
  const prefersReduced = useReducedMotion();

  return (
    <section className="paper-grain relative overflow-hidden border-b border-[#202020]/10 bg-[#F7F4EE]">
      <div className="mx-auto max-w-7xl px-6 pb-14 pt-6 lg:px-12 lg:pb-16 lg:pt-8">
        {/* Top Monograph Strip */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-3 border-b border-[#202020]/10 pb-3.5 text-[10px] uppercase tracking-[0.26em] text-[#5A5751]">
          <span>
            {SITE_CONFIG.studioTitle} — Curated Monograph
          </span>
          <span className="text-[#B69A65]">
            Hand-Poured in {SITE_CONFIG.studioLocation}
          </span>
        </div>

        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Editorial Copy Column */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0.96, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <p className="text-[11px] font-medium uppercase tracking-[0.26em] text-[#B69A65]">
              By {SITE_CONFIG.artistName}
            </p>
            <h1 className="mt-5 font-serif text-5xl leading-[1.02] tracking-tight text-[#202020] sm:text-6xl lg:text-[4.5rem]">
              Art That Captures Emotion.{" "}
              <span className="block italic font-light text-[#5A5751]">Crafted to Last.</span>
            </h1>
            <p className="mt-7 max-w-md text-base leading-relaxed text-[#5A5751]">
              More than a block—it is a memory preserved in liquid glass. Discover one-of-one
              floral keepsakes, devotional spheres, coastal resin paintings, and bespoke heirloom
              creations.
            </p>

            <div className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:items-center">
              <Link
                href="/shop/"
                className="group inline-flex items-center justify-center gap-3 bg-[#202020] px-7 py-4 text-xs font-medium uppercase tracking-[0.18em] text-[#F7F4EE] transition-all duration-300 hover:bg-[#383632]"
              >
                <span>Explore the Collection</span>
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
              <Link
                href="/custom-orders/"
                className="inline-flex items-center justify-center border border-[#202020]/25 px-7 py-4 text-xs font-medium uppercase tracking-[0.18em] text-[#202020] transition-colors hover:border-[#202020] hover:bg-[#E9E1D5]/60"
              >
                Commission a Memory
              </Link>
            </div>

            {/* Subtle studio signature metrics */}
            <div className="mt-11 grid grid-cols-3 gap-4 border-t border-[#202020]/10 pt-6">
              <div>
                <p className="font-serif text-2xl text-[#202020]">72 hrs</p>
                <p className="mt-0.5 text-[10px] uppercase tracking-[0.18em] text-[#5A5751]">
                  Slow Curing
                </p>
              </div>
              <div>
                <p className="font-serif text-2xl text-[#202020]">24k</p>
                <p className="mt-0.5 text-[10px] uppercase tracking-[0.18em] text-[#5A5751]">
                  Gold Leaf Accents
                </p>
              </div>
              <div>
                <p className="font-serif text-2xl text-[#202020]">1 of 1</p>
                <p className="mt-0.5 text-[10px] uppercase tracking-[0.18em] text-[#5A5751]">
                  Bespoke Pieces
                </p>
              </div>
            </div>
          </motion.div>

          {/* Immersive Framed Artwork Showcase */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0.96, scale: 1.02 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.05, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="relative lg:col-span-7"
          >
            <div className="relative border border-[#202020]/15 bg-[#FFFFFF] p-3 shadow-[0_24px_60px_-24px_rgba(32,32,32,0.18)] sm:p-4">
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#E9E1D5]">
                <img
                  src="/images/hero-ocean-triptych.jpg"
                  alt="Handcrafted ocean and 24k gold leaf resin triptych by Mini Blocks displayed on a warm ivory gallery wall"
                  className="h-full w-full object-cover transition-transform duration-1000 ease-out hover:scale-[1.02]"
                />
              </div>

              {/* Museum plaque caption inside frame */}
              <div className="mt-3 flex flex-wrap items-center justify-start gap-4 px-1 text-xs text-[#5A5751]">
                <span>Handcrafted Memory Blocks &amp; Resin Art — Vadodara</span>
                <span className="text-[#B69A65]" aria-hidden="true">·</span>
                <Link
                  href="/shop/"
                  className="font-medium uppercase tracking-[0.16em] text-[#202020] underline decoration-[#B69A65] underline-offset-4 transition-colors hover:text-[#B69A65]"
                >
                  Explore Works
                </Link>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <div className="mt-14 hidden items-center justify-between border-t border-[#202020]/10 pt-6 lg:flex">
          <a
            href="#collections"
            className="inline-flex items-center gap-2.5 text-[11px] uppercase tracking-[0.22em] text-[#5A5751] transition-colors hover:text-[#202020]"
          >
            <ArrowDown className="h-3.5 w-3.5 animate-bounce text-[#B69A65]" aria-hidden="true" />
            <span>Scroll to Curated Exhibition</span>
          </a>
          <span className="text-[11px] uppercase tracking-[0.22em] text-[#5A5751]">
            Original Works &amp; Bespoke Commissions
          </span>
        </div>
      </div>
    </section>
  );
}
