import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { HeroSection } from "@/components/hero/HeroSection";
import { Reveal } from "@/components/animations/Reveal";
import { getFeaturedCollections } from "@/data/collections";
import { getFeaturedProducts } from "@/data/products";
import { BRAND_CONFIG } from "@/data/brand";
import { SHOWROOM_INFO } from "@/data/showroom";
import { buildGeneralEnquiryLink } from "@/lib/whatsapp";

export default function HomePage() {
  const collections = getFeaturedCollections();
  const featuredProducts = getFeaturedProducts();

  return (
    <>
      <HeroSection />

      {/* 02 — Virtual Showroom: Curated Collections */}
      <section className="border-b border-white/10 bg-obsidian py-24">
        <Reveal className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-xs tracking-[0.28em] text-gold-champagne uppercase">
                02 — The Virtual Showroom
              </p>
              <h2 className="font-editorial mt-3 text-4xl text-ivory sm:text-5xl">
                Curated Exhibitions
              </h2>
            </div>
            <Link
              href="/collections"
              className="inline-flex items-center gap-2 text-xs tracking-[0.2em] text-secondary uppercase transition hover:text-gold-champagne"
            >
              <span>View All Collections</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {collections.map((col) => (
              <Link
                key={col.id}
                href={`/collections/${col.slug}`}
                className="group relative overflow-hidden rounded-sm border border-white/10 bg-graphite transition hover:border-gold-antique/50"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden">
                  <Image
                    src={col.coverImage}
                    alt={col.name}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="p-6">
                  <p className="text-[11px] tracking-[0.22em] text-gold-champagne uppercase">
                    {col.subtitle}
                  </p>
                  <h3 className="font-editorial mt-2 text-2xl text-ivory">
                    {col.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-secondary">
                    {col.description}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </Reveal>
      </section>

      {/* 03 — Featured Pieces */}
      <section className="border-b border-white/10 bg-graphite/40 py-24">
        <Reveal className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-xs tracking-[0.28em] text-gold-champagne uppercase">
                03 — Signature Creations
              </p>
              <h2 className="font-editorial mt-3 text-4xl text-ivory sm:text-5xl">
                Interactive 3D &amp; Detail
              </h2>
            </div>
            <p className="max-w-md text-sm text-secondary">
              Inspect selected pieces in 360° or enquire directly with our
              showroom concierge on WhatsApp.
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featuredProducts.map((product) => (
              <Link
                key={product.id}
                href={`/jewellery/${product.slug}`}
                className="group flex flex-col overflow-hidden rounded-sm border border-white/10 bg-obsidian transition hover:border-gold-antique/50"
              >
                <div className="relative aspect-square w-full overflow-hidden bg-graphite">
                  <Image
                    src={product.imageGallery[0]}
                    alt={product.name}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <p className="text-[11px] tracking-[0.2em] text-secondary uppercase">
                      {product.collectionName}
                    </p>
                    <h3 className="font-editorial mt-1.5 text-xl text-ivory">
                      {product.name}
                    </h3>
                  </div>
                  <p className="mt-4 text-xs tracking-[0.18em] text-gold-champagne uppercase">
                    {product.price || "Enquire for Price"}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </Reveal>
      </section>

      {/* 04 — Craftsmanship Storytelling */}
      <section className="border-b border-white/10 bg-obsidian py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <p className="text-xs tracking-[0.28em] text-gold-champagne uppercase">
                04 — Craftsmanship &amp; Heritage
              </p>
              <h2 className="font-editorial mt-3 text-4xl text-ivory sm:text-5xl">
                The Art Behind Every Setting
              </h2>
              <p className="mt-5 text-base leading-relaxed text-secondary">
                {BRAND_CONFIG.description}
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  href="/craftsmanship"
                  className="inline-flex h-11 items-center border border-gold-antique/50 px-6 text-xs tracking-[0.2em] text-gold-champagne uppercase transition hover:bg-gold-antique/10"
                >
                  Explore Craftsmanship
                </Link>
                <Link
                  href="/our-story"
                  className="inline-flex h-11 items-center px-4 text-xs tracking-[0.2em] text-secondary uppercase transition hover:text-ivory"
                >
                  Our Story
                </Link>
              </div>
            </div>

            <div className="grid gap-6 sm:grid-cols-3 lg:col-span-7">
              {BRAND_CONFIG.storyPillars.map((pillar) => (
                <div
                  key={pillar.title}
                  className="showroom-glass rounded-sm p-6"
                >
                  <h3 className="font-editorial text-xl text-ivory">
                    {pillar.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-secondary">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 05 — Physical Showroom */}
      <section className="bg-graphite/30 py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <div>
              <p className="text-xs tracking-[0.28em] text-gold-champagne uppercase">
                05 — Physical Showroom
              </p>
              <h2 className="font-editorial mt-3 text-4xl text-ivory sm:text-5xl">
                Experience the Collection in Person
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-secondary">
                {SHOWROOM_INFO.addressLine1}, {SHOWROOM_INFO.city},{" "}
                {SHOWROOM_INFO.state}
              </p>
              <div className="mt-6 space-y-2 text-sm text-secondary">
                {SHOWROOM_INFO.businessHours.map((item) => (
                  <p key={item.days}>
                    <span className="text-ivory">{item.days}:</span>{" "}
                    {item.hours}
                  </p>
                ))}
              </div>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  href="/showroom"
                  className="inline-flex h-12 items-center bg-gold-antique px-7 text-xs font-medium tracking-[0.22em] text-obsidian uppercase transition hover:bg-gold-champagne"
                >
                  Visit Our Showroom
                </Link>
                <a
                  href={buildGeneralEnquiryLink("Showroom Visit")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-12 items-center border border-white/25 px-7 text-xs tracking-[0.22em] text-ivory uppercase transition hover:border-gold-champagne hover:text-gold-champagne"
                >
                  WhatsApp Concierge
                </a>
              </div>
            </div>

            <div className="relative aspect-[4/3] overflow-hidden rounded-sm border border-white/10">
              <Image
                src={SHOWROOM_INFO.storePhotographs[0].src}
                alt={SHOWROOM_INFO.storePhotographs[0].alt}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
