export interface ProductSpecification {
  label: string;
  value: string;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  category: string;
  collectionSlug: string;
  collectionName: string;
  shortDescription: string;
  detailedDescription: string;
  imageGallery: string[];
  glbModelUrl?: string;
  /** Clearly marked as demonstration / client-verified specifications */
  specifications: ProductSpecification[];
  /** Omit or leave undefined to display "Enquire for Price" */
  price?: string;
  purity?: string;
  grossWeight?: string;
  netWeight?: string;
  stoneDetails?: string;
  hallmarkId?: string;
  occasions?: string[];
  communities?: string[];
  makingChargePercent?: number;
  stoneValue?: number;
  featured: boolean;
  whatsappEnquiryMessage?: string;
  seoTitle: string;
  seoDescription: string;
  isDemoContent?: boolean;
}

export interface Collection {
  id: string;
  name: string;
  slug: string;
  subtitle: string;
  description: string;
  coverImage: string;
  featured: boolean;
  isDemoContent?: boolean;
}

export interface ShowroomInfo {
  brandName: string;
  tagline: string;
  addressLine1: string;
  addressLine2: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
  contactNumber: string;
  whatsappNumber: string;
  email: string;
  businessHours: { days: string; hours: string }[];
  googleMapsUrl: string;
  storePhotographs: { src: string; alt: string }[];
  isPlaceholderConfig: boolean;
}
