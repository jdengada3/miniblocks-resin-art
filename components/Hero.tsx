"use client";

import Link from "next/link";
import { ArrowDown, ArrowRight } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { SITE_CONFIG } from "@/lib/config";

export function Hero() {
  const prefersReduced = useReducedMotion();

  return (
    <section className="relative overflow-hidden border-b border-[#202020]/10 bg-[#F7F4EE]">
      <div className="mx-auto max-w-7xl px-6 pb-16 pt-12 lg:px-12 lg:pb-24 lg:pt-16">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Editorial Copy Column */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <p className="text-[11px] font-medium uppercase tracking-[0.26em] text-[#B69A65]">
              {SITE_CONFIG.studioTitle} — By {SITE_CONFIG.artistName}
            </p>
            <h1 className="mt-5 font-serif text-5xl leading-[1.04] tracking-tight text-[#202020] sm:text-6xl lg:text-[4.25rem]">
              Art That Captures Emotion.{" "}
              <span className="italic font-light text-[#5A5751]">Crafted to Last.</span>
            </h1>
            <p className="mt-7 max-w-md text-base leading-relaxed text-[#5A5751]">
              Hand-poured epoxy resin paintings, coastal seascapes, and sculptural mineral works
              created in small batches—balancing luminous depth with quiet architectural restraint.
            </p>

            <div className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:items-center">
              <Link
                href="/shop/"
                className="inline-flex items-center justify-center gap-3 bg-[#202020] px-7 py-4 text-xs font-medium uppercase tracking-[0.18em] text-[#F7F4EE] transition-colors hover:bg-[#383632]"
              >
                <span>Explore the Collection</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
              <Link
                href="/custom-orders/"
                className="inline-flex items-center justify-center border border-[#202020]/25 px-7 py-4 text-xs font-medium uppercase tracking-[0.18em] text-[#202020] transition-colors hover:border-[#202020] hover:bg-[#E9E1D5]/60"
              >
                Create a Custom Artwork
              </Link>
            </div>
          </motion.div>

          {/* Immersive Artwork Showcase */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, scale: 1.03 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.05, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#E9E1D5]">
              <img
                src="/images/hero-ocean-triptych.jpg"
                alt="Handcrafted ocean and 24k gold leaf resin triptych by Mini Blocks displayed on a warm ivory gallery wall"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="mt-4 flex items-center justify-between text-xs text-[#5A5751]">
              <span>Handcrafted Memory Blocks &amp; Resin Art — Vadodara</span>
              <Link
                href="/shop/"
                className="uppercase tracking-[0.16em] text-[#202020] underline decoration-[#B69A65] underline-offset-4 transition-colors hover:text-[#B69A65]"
              >
                Explore Works
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <div className="mt-14 hidden items-center justify-between border-t border-[#202020]/10 pt-6 lg:flex">
          <a
            href="#collections"
            className="inline-flex items-center gap-2.5 text-[11px] uppercase tracking-[0.22em] text-[#5A5751] transition-colors hover:text-[#202020]"
          >
            <ArrowDown className="h-3.5 w-3.5 text-[#B69A65]" aria-hidden="true" />
            <span>Scroll to Curated Collections</span>
          </a>
          <span className="text-[11px] uppercase tracking-[0.22em] text-[#5A5751]">
            Original Works &amp; Bespoke Commissions
          </span>
        </div>
      </div>
    </section>
  );
}
