import type { Metadata } from "next";
import { Suspense } from "react";
import { ShopCatalog } from "@/components/ShopCatalog";

export const metadata: Metadata = {
  title: "Artwork Collection",
  description:
    "Explore original ocean resin paintings, abstract resin works, quartz geode art, resin clocks, and bespoke decor by Ruchik Chaudhari.",
};

export default function ShopPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-6 py-24 text-sm uppercase tracking-[0.18em] text-[#5A5751] lg:px-12">
          Loading collection...
        </div>
      }
    >
      <ShopCatalog />
    </Suspense>
  );
}
