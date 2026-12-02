"use client";

import { useState, useEffect } from "react";
import { Maximize2, X } from "lucide-react";
import { cn } from "@/lib/utils";

interface ArtworkGalleryProps {
  images: string[];
  artworkName: string;
}

export function ArtworkGallery({ images, artworkName }: ArtworkGalleryProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxOpen]);

  const activeImage = images[selectedIndex] || images[0];

  return (
    <div>
      {/* Main Gallery Frame */}
      <div className="group relative aspect-[4/5] w-full overflow-hidden bg-[#E9E1D5]">
        <img
          src={activeImage}
          alt={`${artworkName} — gallery view ${selectedIndex + 1}`}
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        />
        <button
          type="button"
          onClick={() => setLightboxOpen(true)}
          aria-label="Enlarge artwork image"
          className="absolute bottom-4 right-4 inline-flex items-center gap-2 border border-[#202020]/20 bg-[#F7F4EE]/95 px-3.5 py-2 text-[11px] uppercase tracking-[0.16em] text-[#202020] transition-colors hover:bg-[#202020] hover:text-[#F7F4EE]"
        >
          <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Zoom</span>
        </button>
      </div>

      {/* Thumbnails */}
      {images.length > 1 && (
        <div className="mt-4 grid grid-cols-4 gap-3">
          {images.map((src, idx) => (
            <button
              key={`${src}-${idx}`}
              type="button"
              onClick={() => setSelectedIndex(idx)}
              aria-label={`View angle ${idx + 1} of ${artworkName}`}
              className={cn(
                "relative aspect-square overflow-hidden border transition-all",
                selectedIndex === idx
                  ? "border-[#202020] ring-1 ring-[#202020]"
                  : "border-[#202020]/15 opacity-70 hover:opacity-100"
              )}
            >
              <img
                src={src}
                alt={`${artworkName} thumbnail ${idx + 1}`}
                className="h-full w-full object-cover"
              />
            </button>
          ))}
        </div>
      )}

      {/* Fullscreen Lightbox */}
      {lightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${artworkName} full view`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#202020]/95 p-4 sm:p-10"
          onClick={() => setLightboxOpen(false)}
        >
          <button
            type="button"
            onClick={() => setLightboxOpen(false)}
            aria-label="Close image zoom"
            className="absolute right-5 top-5 inline-flex h-11 w-11 items-center justify-center border border-[#F7F4EE]/25 text-[#F7F4EE] transition-colors hover:bg-[#F7F4EE] hover:text-[#202020]"
          >
            <X className="h-5 w-5" />
          </button>
          <div
            className="relative max-h-[88vh] max-w-5xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={activeImage}
              alt={`${artworkName} high-resolution view`}
              className="max-h-[88vh] w-auto object-contain"
            />
          </div>
        </div>
      )}
    </div>
  );
}
