"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { TouchEvent, useRef, useState } from "react";
import { Box, ChevronLeft, ChevronRight, ImageIcon, ZoomIn, ZoomOut } from "lucide-react";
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
  const has3D = Boolean(product.glbModelUrl);
  const [viewMode, setViewMode] = useState<"3d" | "gallery">(
    has3D ? "3d" : "gallery"
  );
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [isZoomed, setIsZoomed] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const images = product.imageGallery.length
    ? product.imageGallery
    : ["/images/product-ring-1.svg"];
  const activeImage = images[activeImageIdx] || images[0];

  const prevImage = () => {
    setIsZoomed(false);
    setActiveImageIdx((i) => (i === 0 ? images.length - 1 : i - 1));
  };

  const nextImage = () => {
    setIsZoomed(false);
    setActiveImageIdx((i) => (i === images.length - 1 ? 0 : i + 1));
  };

  const handleTouchStart = (e: TouchEvent<HTMLDivElement>) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null || images.length <= 1) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const diff = touchStartX.current - endX;
    if (Math.abs(diff) > 40) {
      if (diff > 0) nextImage();
      else prevImage();
    }
    touchStartX.current = null;
  };

  return (
    <div className="space-y-4">
      {has3D && (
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
      )}

      {has3D && viewMode === "3d" && product.glbModelUrl ? (
        <JewelleryModelViewer
          productName={product.name}
          fallbackImage={activeImage}
          glbModelUrl={product.glbModelUrl}
        />
      ) : (
        <div
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="relative h-[380px] w-full overflow-hidden rounded-sm border border-white/10 bg-graphite sm:h-[520px]"
        >
          <Image
            src={activeImage}
            alt={product.name}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 58vw"
            onClick={() => setIsZoomed((z) => !z)}
            className={`cursor-zoom-in object-cover transition-transform duration-300 ${
              isZoomed ? "scale-150 cursor-zoom-out" : "scale-100"
            }`}
          />

          <button
            type="button"
            onClick={() => setIsZoomed((z) => !z)}
            aria-label={isZoomed ? "Zoom out" : "Zoom in"}
            className="showroom-glass absolute right-4 bottom-4 z-10 flex h-11 w-11 items-center justify-center rounded-sm text-ivory transition hover:border-gold-antique/50"
          >
            {isZoomed ? (
              <ZoomOut className="h-4 w-4" />
            ) : (
              <ZoomIn className="h-4 w-4" />
            )}
          </button>

          {images.length > 1 && (
            <>
              <button
                type="button"
                onClick={prevImage}
                aria-label="Previous photograph"
                className="showroom-glass absolute top-1/2 left-3 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-sm text-ivory transition hover:border-gold-antique/50"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={nextImage}
                aria-label="Next photograph"
                className="showroom-glass absolute top-1/2 right-3 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-sm text-ivory transition hover:border-gold-antique/50"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </>
          )}
        </div>
      )}

      {images.length > 1 && (
        <div className="flex gap-3 overflow-x-auto pb-1">
          {images.map((src, idx) => (
            <button
              key={src + idx}
              type="button"
              onClick={() => {
                setActiveImageIdx(idx);
                setIsZoomed(false);
                setViewMode("gallery");
              }}
              aria-label={`View photograph ${idx + 1}`}
              className={`relative h-20 w-20 shrink-0 overflow-hidden rounded-sm border transition ${
                viewMode === "gallery" && activeImageIdx === idx
                  ? "border-gold-champagne"
                  : "border-white/15 opacity-70 hover:opacity-100"
              }`}
            >
              <Image
                src={src}
                alt={`${product.name} view ${idx + 1}`}
                fill
                sizes="80px"
                className="object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
