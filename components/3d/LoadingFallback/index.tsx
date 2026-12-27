"use client";

import Image from "next/image";

interface LoadingFallbackProps {
  imageSrc?: string;
  alt?: string;
  label?: string;
}

export function LoadingFallback({
  imageSrc = "/images/product-ring-1.svg",
  alt = "Luxury jewellery showcase",
  label = "Preparing 3D Exhibition…",
}: LoadingFallbackProps) {
  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-obsidian">
      <Image
        src={imageSrc}
        alt={alt}
        fill
        priority
        className="object-cover opacity-50"
      />
      <div className="relative z-10 flex flex-col items-center gap-3 px-6 text-center">
        <div className="h-8 w-8 animate-spin rounded-full border border-gold-antique/30 border-t-gold-champagne" />
        <p className="text-xs tracking-[0.25em] text-secondary uppercase">
          {label}
        </p>
      </div>
    </div>
  );
}
