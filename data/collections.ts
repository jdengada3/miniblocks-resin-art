export interface Collection {
  id: string;
  slug: string;
  name: string;
  subtitle: string;
  description: string;
  image: string;
  alt: string;
}

export const COLLECTIONS: Collection[] = [
  {
    id: "ocean-resin-art",
    slug: "Ocean Resin Art",
    name: "Ocean Resin Art",
    subtitle: "Coastal Depth & Seafoam Lacing",
    description:
      "Multi-layered translucent seascapes capturing the stillness of deep water and the kinetic grace of breaking tide.",
    image: "/images/collection-ocean.jpg",
    alt: "Ocean Resin Art by Ruchik Chaudhari showing translucent turquoise layers and white seafoam lacing",
  },
  {
    id: "abstract-resin-art",
    slug: "Abstract Resin Art",
    name: "Abstract Resin Art",
    subtitle: "Fluid Pigments & Metallic Veining",
    description:
      "Organic movement suspended in glass-clear resin, pairing warm ivory and charcoal tones with 24k gold-leaf accents.",
    image: "/images/collection-abstract.jpg",
    alt: "Abstract Resin Art featuring warm ivory, charcoal, and muted gold veining",
  },
  {
    id: "geode-art",
    slug: "Geode Art",
    name: "Geode Art",
    subtitle: "Crystalline Strata & Raw Quartz",
    description:
      "Sculptural wall works inspired by geological formations, combining hand-placed quartz crystals with mineral resin strata.",
    image: "/images/collection-geode.jpg",
    alt: "Geode Resin Art wall sculpture with quartz crystals and champagne gold strata",
  },
  {
    id: "resin-clocks",
    slug: "Resin Clocks",
    name: "Resin Clocks",
    subtitle: "Functional Timepieces",
    description:
      "Minimalist luxury wall clocks poured on seasoned birch panels, finished with silent sweep movements and brushed brass hands.",
    image: "/images/collection-clocks.jpg",
    alt: "Minimalist charcoal and gold resin wall clock with brushed brass hands",
  },
  {
    id: "resin-home-decor",
    slug: "Resin Home Decor",
    name: "Resin Home Decor",
    subtitle: "Tactile Objects for Living Spaces",
    description:
      "Hand-poured serving trays, organic coaster sets, and sculptural table accents crafted for serene everyday rituals.",
    image: "/images/collection-decor.jpg",
    alt: "Handcrafted warm ivory and gold-edged resin serving tray and coaster set",
  },
  {
    id: "customized-resin-creations",
    slug: "Customized Resin Creations",
    name: "Customized Resin Creations",
    subtitle: "Bespoke Commissions",
    description:
      "One-of-one artworks tailored to your architecture, wall proportions, and interior color palette.",
    image: "/images/collection-custom.jpg",
    alt: "Bespoke champagne gold and pearl white resin diptych commissioned for a minimalist living room",
  },
];
