export type ArtworkCategory =
  | "Ocean Resin Art"
  | "Abstract Resin Art"
  | "Geode Art"
  | "Resin Clocks"
  | "Resin Home Decor"
  | "Customized Resin Creations";

export type ArtworkAvailability = "Available" | "Made to Order" | "Sold";

export interface Artwork {
  id: string;
  slug: string;
  name: string;
  category: ArtworkCategory;
  shortDescription: string;
  description: string;
  images: string[];
  dimensions: string;
  materials: string;
  colorPalette: string[];
  finishing: string;
  customization: string;
  price: number | null;
  currency: "INR" | "USD";
  priceOnRequest?: boolean;
  availability: ArtworkAvailability;
  featured: boolean;
  popularity: number;
  dateCreated: string;
}

export const ARTWORKS: Artwork[] = [
  {
    id: "mb-01",
    slug: "baby-ganesha-spiritual-plaque",
    name: "Baby Ganesha Spiritual Plaque",
    category: "Geode Art",
    shortDescription:
      "Handcrafted square resin plaque featuring Baby Ganesha framed with crushed translucent crystal chips and gold leaf accents.",
    description:
      "Small in size, huge in blessings. This devotional keepsake pairs a serene Baby Ganesha illustration on a warm cream base with a border of crushed translucent amber crystals and delicate gold leaf detailing—crafted for home temples and gifting.",
    images: ["/images/collection-geode.jpg", "/images/artwork-detail-1.jpg"],
    dimensions: "Custom sizes available on request",
    materials: "Archival clear epoxy resin, crushed translucent stone chips, 24k gold leaf accents",
    colorPalette: ["Cream White", "Peach Gold", "Amber Crystal"],
    finishing: "High-gloss glass finish with hand-set crystal border",
    customization: "Available with custom border stone tones or personalized blessing text.",
    price: null,
    currency: "INR",
    priceOnRequest: true,
    availability: "Made to Order",
    featured: true,
    popularity: 96,
    dateCreated: "2025-10-30",
  },
  {
    id: "mb-02",
    slug: "red-rose-spherical-paperweight",
    name: "Red Rose Spherical Paperweight",
    category: "Resin Home Decor",
    shortDescription:
      "Crystal-clear spherical resin paperweight encapsulating a preserved deep red rose.",
    description:
      "A little weight that lifts your mood. Each sphere suspends a real preserved red rose in crystal-clear, bubble-free resin—turning a fleeting bloom into a timeless desk or shelf keepsake.",
    images: ["/images/artwork-detail-1.jpg", "/images/collection-decor.jpg"],
    dimensions: "Standard paperweight sphere (custom sizes on request)",
    materials: "Optical-grade clear epoxy resin, preserved natural red rose",
    colorPalette: ["Crystal Clear", "Deep Crimson"],
    finishing: "360-degree hand-polished optical gloss",
    customization: "Can be commissioned with rose colors of your choice or custom initials.",
    price: null,
    currency: "INR",
    priceOnRequest: true,
    availability: "Made to Order",
    featured: true,
    popularity: 94,
    dateCreated: "2025-10-28",
  },
  {
    id: "mb-03",
    slug: "photo-floral-scalloped-keepsake",
    name: "Photo & Floral Scalloped Keepsake",
    category: "Customized Resin Creations",
    shortDescription:
      "Scalloped pastel pink and white marbled resin plaque embedding a personal photograph, dried blooms, seashells, pearls, and gold foil.",
    description:
      "A bond too special to fade—turned into timeless art. Designed to preserve cherished memories, this scalloped keepsake combines soft marbled resin with your personal photograph, dried flowers, miniature seashells, faux pearls, and gold foil.",
    images: ["/images/collection-custom.jpg", "/images/collection-decor.jpg"],
    dimensions: "Coaster / tabletop display size (optional display stand)",
    materials: "Epoxy resin, archival photo print, dried flowers, seashells, faux pearls, gold foil",
    colorPalette: ["Pastel Pink", "Warm White", "Gold Foil", "Natural Shell"],
    finishing: "Scalloped rim with high-gloss protective seal",
    customization: "Fully personalized with your photo, preferred pastel palette, and florals.",
    price: null,
    currency: "INR",
    priceOnRequest: true,
    availability: "Made to Order",
    featured: true,
    popularity: 95,
    dateCreated: "2025-10-18",
  },
  {
    id: "mb-04",
    slug: "mini-resin-hearts-preserved-rose",
    name: "Mini Resin Hearts with Preserved Rose",
    category: "Customized Resin Creations",
    shortDescription:
      "Translucent amber-red and teal-blue heart-shaped resin blocks encapsulating tiny dried rosebuds and leaves.",
    description:
      "Because every heart tells a story. Hand-poured in translucent jewel tones, these pocket-sized heart keepsakes preserve delicate dried rosebuds and botanical leaves.",
    images: ["/images/collection-abstract.jpg", "/images/collection-ocean.jpg"],
    dimensions: "Mini heart paperweight",
    materials: "Translucent tinted epoxy resin, dried rosebuds, botanical leaves",
    colorPalette: ["Amber Red", "Teal Blue", "Botanical Green"],
    finishing: "Smooth hand-beveled edges with glass-like polish",
    customization: "Available in custom color swirls and dried flower pairings.",
    price: null,
    currency: "INR",
    priceOnRequest: true,
    availability: "Made to Order",
    featured: false,
    popularity: 90,
    dateCreated: "2025-10-14",
  },
  {
    id: "mb-05",
    slug: "vihat-maa-devotional-sphere",
    name: "Vihat Maa Devotional Resin Sphere",
    category: "Geode Art",
    shortDescription:
      "Clear resin globe mounted on a lotus-petal stand and dark marbled base, embedding a gold trishul, script, and floral petals.",
    description:
      "When faith turns into timeless art. A luminous clear resin sphere resting on a sculpted lotus-petal stand and gilded dark marbled base, encapsulating a gold-toned trishul, Vihat Maa lettering, and delicate dried petals.",
    images: ["/images/collection-geode.jpg", "/images/collection-custom.jpg"],
    dimensions: "Sphere with lotus-petal stand and square base",
    materials: "Clear epoxy resin, gold-toned trishul & script, dried floral petals, shimmer",
    colorPalette: ["Crystal Clear", "Obsidian Marble", "Metallic Gold", "Magenta Petal"],
    finishing: "Hand-gilded base edges with mirror-gloss sphere polish",
    customization: "Available for custom devotional motifs and base marbling.",
    price: null,
    currency: "INR",
    priceOnRequest: true,
    availability: "Made to Order",
    featured: false,
    popularity: 91,
    dateCreated: "2025-10-13",
  },
  {
    id: "mb-06",
    slug: "faceted-heart-rose-gold-block",
    name: "Faceted Heart Rose & Gold Block",
    category: "Customized Resin Creations",
    shortDescription:
      "Geometric faceted clear resin heart preserving a deep purple rose with stem, gold leaf flakes, and gilded outer edges.",
    description:
      "Turn your memories into timeless art. Cut with architectural facets that catch ambient light, this clear resin heart preserves a whole dried purple-burgundy rose alongside suspended gold leaf flakes.",
    images: ["/images/collection-custom.jpg", "/images/artwork-detail-1.jpg"],
    dimensions: "Tabletop faceted heart block",
    materials: "Optical epoxy resin, preserved rose with stem & leaves, metallic gold leaf",
    colorPalette: ["Crystal Clear", "Burgundy Purple", "Metallic Gold"],
    finishing: "Hand-gilded outer rim with precision-polished facets",
    customization: "Personalize with wedding, anniversary, or gifting flowers and custom text.",
    price: null,
    currency: "INR",
    priceOnRequest: true,
    availability: "Made to Order",
    featured: true,
    popularity: 93,
    dateCreated: "2025-10-11",
  },
  {
    id: "mb-07",
    slug: "positive-vibes-coffee-bean-coaster",
    name: "Positive Vibes Coffee Bean Coaster",
    category: "Resin Home Decor",
    shortDescription:
      "Scalloped milky-white and soft beige marbled coaster with embedded roasted coffee beans and metallic gold lettering.",
    description:
      "Crafted for slow morning coffee rituals or desktop display, this scalloped coaster pairs creamy latte-toned resin marbling with real roasted coffee beans and gold typography.",
    images: ["/images/collection-decor.jpg"],
    dimensions: "Standard scalloped coaster",
    materials: "Heat-resistant epoxy resin, roasted coffee beans, metallic gold lettering",
    colorPalette: ["Milky White", "Soft Beige", "Espresso Brown", "Muted Gold"],
    finishing: "High-gloss protective coat (display stand optional)",
    customization: "Available as single coasters or sets of 4 with custom quotes.",
    price: null,
    currency: "INR",
    priceOnRequest: true,
    availability: "Made to Order",
    featured: false,
    popularity: 92,
    dateCreated: "2025-10-10",
  },
  {
    id: "mb-08",
    slug: "vertical-rose-date-memory-block",
    name: "Vertical Rose & Date Memory Block",
    category: "Customized Resin Creations",
    shortDescription:
      "Upright clear rectangular resin block preserving a dried rose, pearl beads, gold leaf flakes, and custom date lettering.",
    description:
      "Little block, big story. A sleek upright memory block preserving a single dried rose, delicate white pearl accents, suspended gold leaf, and your milestone date in gold script.",
    images: ["/images/artwork-detail-1.jpg", "/images/collection-custom.jpg"],
    dimensions: "Upright rectangular block",
    materials: "Clear epoxy resin, preserved rose, faux pearls, gold leaf, custom date script",
    colorPalette: ["Crystal Clear", "Deep Rose", "Pearl White", "Gold Leaf"],
    finishing: "Crystal-clear polished faces with crisp architectural edges",
    customization: "Customize with any milestone date, initials, or preserved bloom.",
    price: null,
    currency: "INR",
    priceOnRequest: true,
    availability: "Made to Order",
    featured: false,
    popularity: 88,
    dateCreated: "2025-10-09",
  },
  {
    id: "mb-09",
    slug: "personalized-name-flower-mini-blocks",
    name: "Personalized Name & Flower Mini Blocks",
    category: "Customized Resin Creations",
    shortDescription:
      "Clear rectangular mini resin blocks preserving upright dried flowers on a dark base, personalized with metallic script names.",
    description:
      "Dripping in creativity—thoughtful personalized keepsakes where each miniature block holds an upright dried bloom anchored in a deep charcoal base and finished with custom metallic script.",
    images: ["/images/collection-abstract.jpg", "/images/collection-decor.jpg"],
    dimensions: "Mini rectangular keepsake block (individual or gifting sets)",
    materials: "Clear epoxy resin, dark pigmented base, dried botanical flowers, metallic script",
    colorPalette: ["Crystal Clear", "Charcoal Base", "Floral Pastels", "Gold & Silver"],
    finishing: "Hand-polished mini block edges",
    customization: "Fully personalized with individual names and flower color choices.",
    price: null,
    currency: "INR",
    priceOnRequest: true,
    availability: "Made to Order",
    featured: false,
    popularity: 91,
    dateCreated: "2025-03-13",
  },
];
