import type { Metadata } from "next";
import { SHOWROOM_INFO } from "@/data/showroom";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://sidhivinnayakjwellers.example.com";

export function buildPageMetadata(params: {
  title: string;
  description: string;
  path?: string;
}): Metadata {
  const url = params.path ? `${SITE_URL}${params.path}` : SITE_URL;
  return {
    title: params.title,
    description: params.description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: params.title,
      description: params.description,
      url,
      siteName: SHOWROOM_INFO.brandName,
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: params.title,
      description: params.description,
    },
  };
}
