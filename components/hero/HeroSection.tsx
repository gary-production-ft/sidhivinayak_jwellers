"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { LoadingFallback } from "@/components/3d/LoadingFallback";
import { BRAND_CONFIG } from "@/data/brand";

const JewelleryHeroScene = dynamic(
  () =>
    import("@/components/3d/JewelleryHeroScene").then(
      (mod) => mod.JewelleryHeroScene
    ),
  {
    ssr: false,
    loading: () => (
      <LoadingFallback
        imageSrc="/images/product-ring-1.svg"
        alt="Aurelia Solitaire Ring 3D Showcase"
      />
    ),
  }
);

export function HeroSection() {
  return (
    <section className="relative flex min-h-[88vh] items-center overflow-hidden border-b border-white/10 bg-obsidian">
      {/* 3D Canvas Layer */}
      <div className="absolute inset-0 z-0 lg:left-1/3">
        <JewelleryHeroScene />
      </div>

      {/* Subtle architectural vignette */}
      <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-r from-obsidian via-obsidian/80 to-transparent lg:w-2/3" />

      {/* Editorial Foreground */}
      <div className="relative z-20 mx-auto w-full max-w-7xl px-6 py-24 lg:px-10">
        <div className="max-w-xl">
          <p className="text-xs tracking-[0.3em] text-gold-champagne uppercase">
            {BRAND_CONFIG.name} · Digital Flagship
          </p>
          <h1 className="font-editorial mt-5 text-5xl leading-[1.06] font-normal text-ivory sm:text-6xl lg:text-7xl">
            Beyond Jewellery.
            <span className="block text-gold-champagne">Into Legacy.</span>
          </h1>
          <p className="mt-6 max-w-md text-base leading-relaxed text-secondary">
            Enter a private digital showroom of architectural gold, precision-set
            diamonds, and heirloom bridal creations.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Link
              href="/collections"
              className="inline-flex h-12 items-center bg-gold-antique px-7 text-xs font-medium tracking-[0.22em] text-obsidian uppercase transition hover:bg-gold-champagne"
            >
              Explore Collections
            </Link>
            <Link
              href="/showroom"
              className="inline-flex h-12 items-center border border-white/25 px-7 text-xs tracking-[0.22em] text-ivory uppercase transition hover:border-gold-champagne hover:text-gold-champagne"
            >
              Visit Our Showroom
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
