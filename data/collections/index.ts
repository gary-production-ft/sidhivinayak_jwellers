import { Collection } from "../types";

/**
 * DEMONSTRATION COLLECTIONS
 * Replace with verified client collections or connect to Sanity/CMS.
 */
export const COLLECTIONS: Collection[] = [
  {
    id: "col-gold",
    name: "Gold Jewellery",
    slug: "gold-jewellery",
    subtitle: "Sculpted 22K & 18K Heritage",
    description:
      "Architectural gold forms finished with satin-brushed and mirror-polished surfaces.",
    coverImage: "/images/collection-gold.svg",
    featured: true,
    isDemoContent: true,
  },
  {
    id: "col-diamond",
    name: "Diamond Jewellery",
    slug: "diamond-jewellery",
    subtitle: "Precision-Set Brilliance",
    description:
      "Solitaires and pavé compositions engineered for maximum light dispersion.",
    coverImage: "/images/collection-diamond.svg",
    featured: true,
    isDemoContent: true,
  },
  {
    id: "col-bridal",
    name: "Bridal Collections",
    slug: "bridal-collections",
    subtitle: "Heirloom Trousseau Suites",
    description:
      "Ceremonial necklaces, chokers, and ensembles crafted for milestone celebrations.",
    coverImage: "/images/collection-bridal.svg",
    featured: true,
    isDemoContent: true,
  },
  {
    id: "col-rings",
    name: "Rings & Necklaces",
    slug: "rings-and-necklaces",
    subtitle: "Signature Silhouettes",
    description:
      "Contemporary statement rings and fluid neckpieces designed for effortless wear.",
    coverImage: "/images/collection-rings.svg",
    featured: true,
    isDemoContent: true,
  },
  {
    id: "col-traditional",
    name: "Traditional Collections",
    slug: "traditional-collections",
    subtitle: "Timeless Temple & Kundan",
    description:
      "Revered Indian motifs reimagined with refined proportions and balanced weight.",
    coverImage: "/images/collection-traditional.svg",
    featured: true,
    isDemoContent: true,
  },
];

export function getCollectionBySlug(slug: string): Collection | undefined {
  return COLLECTIONS.find((c) => c.slug === slug);
}

export function getFeaturedCollections(): Collection[] {
  return COLLECTIONS.filter((c) => c.featured);
}
