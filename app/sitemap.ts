import type { MetadataRoute } from "next";
import { COLLECTIONS } from "@/data/collections";
import { getVisibleProducts } from "@/data/products";
import { SITE_URL } from "@/lib/config";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/collections",
    "/shubh-aarambh",
    "/our-story",
    "/our-promise",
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

  const productRoutes = getVisibleProducts().map((p) => ({
    url: `${SITE_URL}/jewellery/${p.slug}`,
    lastModified: new Date(),
  }));

  return [...staticRoutes, ...collectionRoutes, ...productRoutes];
}
