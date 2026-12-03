import { ARTWORKS, type Artwork, type ArtworkAvailability, type ArtworkCategory } from "@/data/products";
import { SITE_CONFIG } from "./config";

const VALID_CATEGORIES = new Set<ArtworkCategory>([
  "Ocean Resin Art",
  "Abstract Resin Art",
  "Geode Art",
  "Resin Clocks",
  "Resin Home Decor",
  "Customized Resin Creations",
]);

const VALID_AVAILABILITY = new Set<ArtworkAvailability>([
  "Available",
  "Made to Order",
  "Sold",
]);

/**
 * Normalizes dynamic image URLs from Google Sheets:
 * - Google Drive share links -> direct lh3.googleusercontent.com CDN URL
 * - Direct HTTPS URLs (Cloudflare R2, Cloudinary, ImgBB, etc.) -> unchanged
 * - Local /images/... paths -> unchanged
 */
export function normalizeImageUrl(raw: string): string {
  const url = raw.trim();
  if (!url) return "";

  const fileMatch = url.match(/drive\.google\.com\/file\/d\/([a-zA-Z0-9_-]+)/);
  if (fileMatch?.[1]) {
    return `https://lh3.googleusercontent.com/d/${fileMatch[1]}=w1600`;
  }

  const openMatch = url.match(/drive\.google\.com\/(?:open|uc)\?[^#]*id=([a-zA-Z0-9_-]+)/);
  if (openMatch?.[1]) {
    return `https://lh3.googleusercontent.com/d/${openMatch[1]}=w1600`;
  }

  return url;
}

/**
 * RFC-4180 compliant CSV parser supporting quoted commas, newlines, and escaped quotes.
 */
export function parseCsv(text: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let cell = "";
  let inQuotes = false;

  for (let i = 0; i < text.length; i++) {
    const char = text[i];
    const next = text[i + 1];

    if (inQuotes) {
      if (char === '"' && next === '"') {
        cell += '"';
        i++;
      } else if (char === '"') {
        inQuotes = false;
      } else {
        cell += char;
      }
      continue;
    }

    if (char === '"') {
      inQuotes = true;
    } else if (char === ",") {
      row.push(cell);
      cell = "";
    } else if (char === "\r" && next === "\n") {
      row.push(cell);
      rows.push(row);
      row = [];
      cell = "";
      i++;
    } else if (char === "\n" || char === "\r") {
      row.push(cell);
      rows.push(row);
      row = [];
      cell = "";
    } else {
      cell += char;
    }
  }

  if (cell.length > 0 || row.length > 0) {
    row.push(cell);
    rows.push(row);
  }

  return rows;
}

function parseBoolean(val: string | undefined): boolean {
  return (val || "").trim().toUpperCase() === "TRUE";
}

function parseList(val: string | undefined): string[] {
  if (!val) return [];
  return val
    .split(/[|,]/)
    .map((item) => item.trim())
    .filter(Boolean);
}

export function getGoogleSheetCsvUrl(): string {
  const sheetId = SITE_CONFIG.googleSheetId.trim();
  const tab = encodeURIComponent(SITE_CONFIG.googleSheetTab.trim());
  return `https://docs.google.com/spreadsheets/d/${sheetId}/gviz/tq?tqx=out:csv&sheet=${tab}`;
}

/**
 * Fetches live artworks from the configured Google Sheet.
 * Falls back to static ARTWORKS if the sheet is private, unreachable, or empty.
 */
export async function fetchLiveArtworks(): Promise<{
  artworks: Artwork[];
  source: "google-sheets" | "fallback";
}> {
  const sheetId = SITE_CONFIG.googleSheetId.trim();
  if (!sheetId) {
    return { artworks: ARTWORKS, source: "fallback" };
  }

  try {
    const res = await fetch(getGoogleSheetCsvUrl());
    if (!res.ok) {
      return { artworks: ARTWORKS, source: "fallback" };
    }

    const csv = await res.text();
    // If the sheet is not shared publicly, Google returns an HTML login page instead of CSV
    if (csv.trim().startsWith("<")) {
      return { artworks: ARTWORKS, source: "fallback" };
    }

    const rows = parseCsv(csv);
    if (rows.length < 2) {
      return { artworks: ARTWORKS, source: "fallback" };
    }

    const headers = rows[0].map((h) => h.trim());
    const idx = (name: string) => headers.indexOf(name);

    const parsed: Artwork[] = [];

    for (let r = 1; r < rows.length; r++) {
      const cols = rows[r];
      const get = (name: string) => {
        const i = idx(name);
        return i >= 0 && i < cols.length ? cols[i].trim() : "";
      };

      const slug = get("slug");
      const name = get("name");
      if (!slug || !name) continue;

      const rawCategory = get("category") as ArtworkCategory;
      const category = VALID_CATEGORIES.has(rawCategory)
        ? rawCategory
        : "Abstract Resin Art";

      const rawAvailability = get("availability") as ArtworkAvailability;
      const availability = VALID_AVAILABILITY.has(rawAvailability)
        ? rawAvailability
        : "Available";

      const rawImages = (get("images") || "")
        .split("|")
        .map(normalizeImageUrl)
        .filter(Boolean);
      const images = rawImages.length > 0 ? rawImages : ["/images/collection-abstract.jpg"];

      const priceStr = get("price").replace(/[^\d.]/g, "");
      const parsedPrice = priceStr ? Number(priceStr) : 0;
      const priceOnRequest = parseBoolean(get("priceOnRequest")) || parsedPrice <= 0;

      const currency = get("currency").toUpperCase() === "USD" ? "USD" : "INR";

      parsed.push({
        id: get("id") || `sheet-${r}`,
        slug,
        name,
        category,
        shortDescription: get("shortDescription") || "",
        description: get("description") || get("shortDescription") || "",
        images,
        dimensions: get("dimensions") || "Custom dimensions",
        materials: get("materials") || "Archival epoxy resin & mineral pigments",
        colorPalette: parseList(get("colorPalette")),
        finishing: get("finishing") || "Hand-polished gallery finish",
        customization: get("customization") || "Available for bespoke sizing and palette.",
        price: priceOnRequest ? null : parsedPrice,
        currency,
        priceOnRequest,
        availability,
        featured: parseBoolean(get("featured")),
        popularity: Number(get("popularity")) || 80,
        dateCreated: get("dateCreated") || new Date().toISOString().slice(0, 10),
      });
    }

    if (parsed.length === 0) {
      return { artworks: ARTWORKS, source: "fallback" };
    }

    return { artworks: parsed, source: "google-sheets" };
  } catch {
    return { artworks: ARTWORKS, source: "fallback" };
  }
}
