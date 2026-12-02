import type { MetadataRoute } from "next";
import { ARTWORKS } from "@/data/products";
import { SITE_CONFIG } from "@/lib/config";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = SITE_CONFIG.siteUrl.replace(/\/$/, "");
  const staticRoutes = ["", "/shop/", "/about/", "/custom-orders/", "/contact/"].map(
    (route) => ({
      url: `${baseUrl}${route}`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: route === "" ? 1.0 : 0.85,
    })
  );

  const productRoutes = ARTWORKS.map((art) => ({
    url: `${baseUrl}/shop/${art.slug}/`,
    lastModified: new Date(art.dateCreated),
    changeFrequency: "monthly" as const,
    priority: 0.75,
  }));

  return [...staticRoutes, ...productRoutes];
}
