"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { ARTWORKS, type Artwork } from "@/data/products";
import { fetchLiveArtworks } from "@/lib/sheets";

interface LiveCatalogContextValue {
  artworks: Artwork[];
  source: "google-sheets" | "fallback";
  loading: boolean;
}

const LiveCatalogContext = createContext<LiveCatalogContextValue>({
  artworks: ARTWORKS,
  source: "fallback",
  loading: false,
});

export function LiveCatalogProvider({ children }: { children: ReactNode }) {
  const [artworks, setArtworks] = useState<Artwork[]>(ARTWORKS);
  const [source, setSource] = useState<"google-sheets" | "fallback">("fallback");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    fetchLiveArtworks()
      .then((res) => {
        if (!active) return;
        setArtworks(res.artworks);
        setSource(res.source);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  return (
    <LiveCatalogContext.Provider value={{ artworks, source, loading }}>
      <div data-catalog-source={source} className="contents">
        {children}
      </div>
    </LiveCatalogContext.Provider>
  );
}

export function useLiveCatalog() {
  return useContext(LiveCatalogContext);
}
