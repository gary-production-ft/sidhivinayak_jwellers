"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useState } from "react";
import { Box, ImageIcon } from "lucide-react";
import { LoadingFallback } from "@/components/3d/LoadingFallback";
import { Product } from "@/data/types";

const JewelleryModelViewer = dynamic(
  () =>
    import("@/components/3d/JewelleryModelViewer").then(
      (mod) => mod.JewelleryModelViewer
    ),
  {
    ssr: false,
    loading: () => <LoadingFallback label="Loading 3D Viewer…" />,
  }
);

export function ProductDetailClient({ product }: { product: Product }) {
  const [viewMode, setViewMode] = useState<"3d" | "gallery">("3d");
  const [activeImageIdx, setActiveImageIdx] = useState(0);

  const activeImage =
    product.imageGallery[activeImageIdx] || product.imageGallery[0];

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => setViewMode("3d")}
          className={`inline-flex h-11 items-center gap-2 rounded-sm border px-4 text-xs tracking-[0.18em] uppercase transition ${
            viewMode === "3d"
              ? "border-gold-champagne bg-gold-antique/15 text-gold-champagne"
              : "border-white/15 text-secondary hover:text-ivory"
          }`}
        >
          <Box className="h-4 w-4" />
          <span>3D View</span>
        </button>
        <button
          type="button"
          onClick={() => setViewMode("gallery")}
          className={`inline-flex h-11 items-center gap-2 rounded-sm border px-4 text-xs tracking-[0.18em] uppercase transition ${
            viewMode === "gallery"
              ? "border-gold-champagne bg-gold-antique/15 text-gold-champagne"
              : "border-white/15 text-secondary hover:text-ivory"
          }`}
        >
          <ImageIcon className="h-4 w-4" />
          <span>Photographs</span>
        </button>
      </div>

      {viewMode === "3d" ? (
        <JewelleryModelViewer
          productName={product.name}
          fallbackImage={activeImage}
        />
      ) : (
        <div className="relative h-[420px] w-full overflow-hidden rounded-sm border border-white/10 bg-graphite sm:h-[520px]">
          <Image
            src={activeImage}
            alt={product.name}
            fill
            priority
            className="object-cover"
          />
        </div>
      )}

      {product.imageGallery.length > 1 && (
        <div className="flex gap-3">
          {product.imageGallery.map((src, idx) => (
            <button
              key={src + idx}
              type="button"
              onClick={() => {
                setActiveImageIdx(idx);
                setViewMode("gallery");
              }}
              aria-label={`View photograph ${idx + 1}`}
              className={`relative h-20 w-20 overflow-hidden rounded-sm border transition ${
                viewMode === "gallery" && activeImageIdx === idx
                  ? "border-gold-champagne"
                  : "border-white/15 opacity-70 hover:opacity-100"
              }`}
            >
              <Image
                src={src}
                alt={`${product.name} view ${idx + 1}`}
                fill
                className="object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
