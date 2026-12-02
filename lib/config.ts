export const SITE_CONFIG = {
  artistName: "Ruchik Chaudhari",
  studioTitle: "Mini Blocks",
  tagline: "Bespoke Resin Art & Sculptural Surfaces",
  description:
    "Mini Blocks — contemporary epoxy resin paintings, ocean seascapes, mineral geodes, and bespoke sculptural decor handcrafted by independent artist Ruchik Chaudhari.",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://miniblocks-in.pages.dev",
  whatsappNumber: (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "919737820380").replace(/[^\d]/g, ""),
  email: process.env.NEXT_PUBLIC_ARTIST_EMAIL || "studio@ruchikchaudhari.art",
  instagramUrl: process.env.NEXT_PUBLIC_INSTAGRAM_URL || "https://instagram.com/miniblocks.in",
  pinterestUrl: process.env.NEXT_PUBLIC_PINTEREST_URL || "https://pinterest.com/ruchikchaudhariart",
  studioLocation: process.env.NEXT_PUBLIC_STUDIO_LOCATION || "Vadodara, Gujarat, India",
  googleSheetId:
    process.env.NEXT_PUBLIC_GOOGLE_SHEET_ID || "1NcDV-kFnfihy-SxdPQZpFtgBqL8nhEBuxDA4xgiRpCU",
  googleSheetTab: process.env.NEXT_PUBLIC_GOOGLE_SHEET_TAB || "Artworks",
  defaultMessages: {
    general:
      "Hello! I visited the Mini Blocks online gallery and would love to enquire about Ruchik Chaudhari's resin artworks.",
    customOrder:
      "Hello! I would love to commission a custom resin artwork from Mini Blocks. Can we discuss the available customization options?",
    productEnquiry: (name: string, url: string) =>
      `Hello! I discovered your website and I'm interested in "${name}" (${url}). Could you please share the price, availability, and delivery details?`,
    productOrder: (name: string, url: string) =>
      `Hello! I would like to order "${name}" (${url}). Please share more details about availability, pricing, and delivery.`,
  },
} as const;
