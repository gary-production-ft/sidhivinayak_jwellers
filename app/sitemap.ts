import type { MetadataRoute } from "next";
import { COLLECTIONS } from "@/data/collections";
import { PRODUCTS } from "@/data/products";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://sidhivinnayakjwellers.example.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/collections",
    "/our-story",
    "/craftsmanship",
    "/showroom",
    "/contact",
    "/privacy",
  ].map((route) => ({
    url: `${SITE_URL}${route}`,
    lastModified: new Date(),
  }));

  const collectionRoutes = COLLECTIONS.map((c) => ({
    url: `${SITE_URL}/collections/${c.slug}`,
    lastModified: new Date(),
  }));

  const productRoutes = PRODUCTS.map((p) => ({
    url: `${SITE_URL}/jewellery/${p.slug}`,
    lastModified: new Date(),
  }));

  return [...staticRoutes, ...collectionRoutes, ...productRoutes];
}
