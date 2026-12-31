import { Product } from "../types";

/**
 * DEMONSTRATION PRODUCTS
 * No fabricated purity, carat, weight, certifications, or prices.
 * Pricing is intentionally omitted to display "Enquire for Price".
 */
export const PRODUCTS: Product[] = [
  {
    id: "RING-001",
    name: "Aurelia Solitaire Ring",
    slug: "aurelia-solitaire-ring",
    category: "Rings",
    collectionSlug: "diamond-jewellery",
    collectionName: "Diamond Jewellery",
    shortDescription:
      "A sculptural four-prong solitaire ring designed to elevate natural brilliance.",
    detailedDescription:
      "Demonstration piece: The Aurelia Solitaire Ring pairs a tapered gallery with a raised cathedral setting, allowing light to enter from every angle. Available for private viewing and customisation at our showroom.",
    imageGallery: [
      "/images/product-ring-1.svg",
      "/images/product-ring-2.svg",
    ],
    specifications: [
      { label: "Product Code", value: "RING-001" },
      { label: "Collection", value: "Diamond Jewellery" },
      { label: "Availability", value: "Made to Order / In-Showroom Viewing" },
    ],
    featured: true,
    seoTitle: "Aurelia Solitaire Ring | Sidhivinayak Jwellers",
    seoDescription:
      "Explore the Aurelia Solitaire Ring in 3D and enquire directly on WhatsApp for showroom viewing.",
    isDemoContent: true,
  },
  {
    id: "NECK-002",
    name: "Surya Architectural Collar",
    slug: "surya-architectural-collar",
    category: "Necklaces",
    collectionSlug: "gold-jewellery",
    collectionName: "Gold Jewellery",
    shortDescription:
      "Articulated gold links with a warm satin finish and contemporary drape.",
    detailedDescription:
      "Demonstration piece: Crafted to sit seamlessly along the collarbone, the Surya Architectural Collar balances bold presence with fluid articulation.",
    imageGallery: [
      "/images/product-necklace-1.svg",
      "/images/product-necklace-2.svg",
    ],
    specifications: [
      { label: "Product Code", value: "NECK-002" },
      { label: "Collection", value: "Gold Jewellery" },
      { label: "Availability", value: "Showroom Consultation" },
    ],
    featured: true,
    seoTitle: "Surya Architectural Collar | Sidhivinayak Jwellers",
    seoDescription:
      "Discover the Surya Architectural Collar from our Gold Jewellery collection.",
    isDemoContent: true,
  },
  {
    id: "BRID-003",
    name: "Maharani Bridal Choker",
    slug: "maharani-bridal-choker",
    category: "Bridal",
    collectionSlug: "bridal-collections",
    collectionName: "Bridal Collections",
    shortDescription:
      "A ceremonial bridal choker uniting traditional artistry with modern comfort.",
    detailedDescription:
      "Demonstration piece: Designed for milestone celebrations, featuring intricate hand-finished detailing and a contoured clasp for extended wear.",
    imageGallery: [
      "/images/product-bridal-1.svg",
      "/images/product-bridal-2.svg",
    ],
    specifications: [
      { label: "Product Code", value: "BRID-003" },
      { label: "Collection", value: "Bridal Collections" },
      { label: "Availability", value: "By Private Appointment" },
    ],
    featured: true,
    seoTitle: "Maharani Bridal Choker | Sidhivinayak Jwellers",
    seoDescription:
      "View the Maharani Bridal Choker and schedule a private bridal consultation.",
    isDemoContent: true,
  },
  {
    id: "RING-004",
    name: "VedaPavé Band",
    slug: "veda-pave-band",
    category: "Rings",
    collectionSlug: "rings-and-necklaces",
    collectionName: "Rings & Necklaces",
    shortDescription:
      "A refined eternity-inspired band with micro-set brilliance.",
    detailedDescription:
      "Demonstration piece: Engineered for daily elegance or stacking alongside a solitaire, with a comfort-fit interior profile.",
    imageGallery: [
      "/images/product-ring-2.svg",
      "/images/product-ring-1.svg",
    ],
    specifications: [
      { label: "Product Code", value: "RING-004" },
      { label: "Collection", value: "Rings & Necklaces" },
      { label: "Availability", value: "In-Showroom Viewing" },
    ],
    featured: true,
    seoTitle: "Veda Pavé Band | Sidhivinayak Jwellers",
    seoDescription:
      "Explore the Veda Pavé Band in 3D and enquire on WhatsApp.",
    isDemoContent: true,
  },
  {
    id: "TRAD-005",
    name: "Kala Heritage Kada",
    slug: "kala-heritage-kada",
    category: "Bangles",
    collectionSlug: "traditional-collections",
    collectionName: "Traditional Collections",
    shortDescription:
      "Hand-engraved traditional kada with antique gold depth.",
    detailedDescription:
      "Demonstration piece: Inspired by classical temple architecture, finished with subtle antique patina to accentuate fine relief work.",
    imageGallery: [
      "/images/product-bangle-1.svg",
      "/images/product-bangle-2.svg",
    ],
    specifications: [
      { label: "Product Code", value: "TRAD-005" },
      { label: "Collection", value: "Traditional Collections" },
      { label: "Availability", value: "Showroom Consultation" },
    ],
    featured: false,
    seoTitle: "Kala Heritage Kada | Sidhivinayak Jwellers",
    seoDescription:
      "Discover the Kala Heritage Kada from our Traditional Collections.",
    isDemoContent: true,
  },
];

const IS_PRODUCTION = process.env.NODE_ENV === "production";

export function getVisibleProducts(): Product[] {
  return IS_PRODUCTION ? PRODUCTS.filter((p) => !p.isDemoContent) : PRODUCTS;
}

export function getProductBySlug(slug: string): Product | undefined {
  return getVisibleProducts().find((p) => p.slug === slug);
}

export function getProductsByCollection(collectionSlug: string): Product[] {
  return getVisibleProducts().filter(
    (p) => p.collectionSlug === collectionSlug
  );
}

export function getFeaturedProducts(): Product[] {
  return getVisibleProducts().filter((p) => p.featured);
}

export function getRelatedProducts(product: Product, limit = 3): Product[] {
  const visible = getVisibleProducts();
  return visible
    .filter(
      (p) => p.slug !== product.slug && p.collectionSlug === product.collectionSlug
    )
    .concat(
      visible.filter(
        (p) =>
          p.slug !== product.slug && p.collectionSlug !== product.collectionSlug
      )
    )
    .slice(0, limit);
}
