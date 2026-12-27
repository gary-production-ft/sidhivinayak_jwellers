"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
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
  const sectionRef = useRef<HTMLElement>(null);
  const [ringOpacity, setRingOpacity] = useState(0.85);

  useEffect(() => {
    const updateOpacity = () => {
      const heroHeight = sectionRef.current?.offsetHeight || window.innerHeight * 0.88;
      // Fade out fully before the Collections section arrives (~85% of hero height)
      const progress = Math.min(Math.max(window.scrollY / (heroHeight * 0.85), 0), 1);
      setRingOpacity(0.85 * (1 - progress));
    };
    updateOpacity();
    window.addEventListener("scroll", updateOpacity, { passive: true });
    window.addEventListener("resize", updateOpacity, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateOpacity);
      window.removeEventListener("resize", updateOpacity);
    };
  }, []);

  const isRingVisible = ringOpacity > 0.02;

  return (
    <section
      ref={sectionRef}
      className="relative flex min-h-[88vh] items-center overflow-hidden border-b border-white/10 bg-obsidian"
    >
      {/* 3D Canvas Layer — fades out before Collections and pauses when invisible */}
      <div
        style={{ opacity: ringOpacity }}
        className="pointer-events-none fixed inset-0 z-0 transition-opacity duration-150"
      >
        <JewelleryHeroScene isVisible={isRingVisible} />
      </div>

      {/* Full-width architectural backdrop behind hero text (no hard edge) */}
      <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-r from-obsidian/95 via-obsidian/65 to-transparent" />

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
              className="inline-flex h-12 items-center bg-gold-antique px-7 text-xs font-medium tracking-[0.22em] text-obsidian uppercase transition hover:bg-gold-champagne active:scale-[0.99]"
            >
              Explore Collections
            </Link>
            <Link
              href="/showroom"
              className="inline-flex h-12 items-center border border-white/25 px-7 text-xs tracking-[0.22em] text-ivory uppercase transition hover:border-gold-champagne hover:text-gold-champagne active:scale-[0.99]"
            >
              Visit Our Showroom
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
