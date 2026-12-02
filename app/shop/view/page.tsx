"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { ArtworkDetailView } from "@/components/ArtworkDetailView";

function DynamicArtworkContent() {
  const searchParams = useSearchParams();
  const slug = searchParams.get("slug") || "";
  return <ArtworkDetailView slug={slug} />;
}

export default function DynamicArtworkPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-6 py-24 text-sm uppercase tracking-[0.18em] text-[#5A5751] lg:px-12">
          Loading artwork...
        </div>
      }
    >
      <DynamicArtworkContent />
    </Suspense>
  );
}
