import Image from "next/image";
import Link from "next/link";
import { COLLECTIONS } from "@/data/collections";
import { buildPageMetadata } from "@/lib/seo";
import { buildCollectionEnquiryLink, buildGeneralEnquiryLink } from "@/lib/whatsapp";
import { Reveal } from "@/components/animations/Reveal";
import { BRAND_CONFIG } from "@/data/brand";
import { OCCASIONS } from "@/data/occasions";

export const metadata = buildPageMetadata({
  title: "Collections",
  description: `Explore curated gold, diamond, bridal, and traditional jewellery collections at ${BRAND_CONFIG.name}.`,
  path: "/collections",
});

export default function CollectionsPage() {
  return (
    <div className="mx-auto max-w-7xl px-6 py-20 lg:px-10">
      <div className="max-w-2xl">
        <p className="text-xs tracking-[0.28em] text-gold-champagne uppercase">
          Curated Exhibitions
        </p>
        <h1 className="font-editorial mt-3 text-4xl text-ivory sm:text-5xl">
          Jewellery Collections
        </h1>
        <p className="mt-4 text-base leading-relaxed text-secondary">
          Each collection is conceived as a distinct architectural chapter.
          Explore pieces online and enquire directly via WhatsApp for private
          showroom viewing.
        </p>
      </div>

      <div className="mt-14 grid gap-8 md:grid-cols-2">
        {COLLECTIONS.map((col, idx) => (
          <Reveal key={col.id} delay={Math.min(idx * 0.06, 0.24)}>
            <div className="flex h-full flex-col overflow-hidden rounded-sm border border-white/10 bg-graphite/50 transition hover:-translate-y-0.5 hover:border-gold-antique/50">
            <Link
              href={`/collections/${col.slug}`}
              className="group relative aspect-[16/10] w-full overflow-hidden"
            >
              <Image
                src={col.coverImage}
                alt={col.name}
                fill
                className="object-cover transition duration-700 group-hover:scale-105"
              />
            </Link>
            <div className="flex flex-1 flex-col justify-between p-7">
              <div>
                <p className="text-xs tracking-[0.22em] text-gold-champagne uppercase">
                  {col.subtitle}
                </p>
                <h2 className="font-editorial mt-2 text-3xl text-ivory">
                  {col.name}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-secondary">
                  {col.description}
                </p>
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href={`/collections/${col.slug}`}
                  className="inline-flex h-11 items-center bg-gold-antique px-6 text-xs font-medium tracking-[0.2em] text-obsidian uppercase transition hover:bg-gold-champagne"
                >
                  Explore Pieces
                </Link>
                <a
                  href={buildCollectionEnquiryLink(col.name)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 items-center border border-white/20 px-5 text-xs tracking-[0.2em] text-ivory uppercase transition hover:border-gold-champagne hover:text-gold-champagne"
                >
                  Enquire on WhatsApp
                </a>
              </div>
            </div>
          </div>
          </Reveal>
        ))}
      </div>

      {/* Shop by Occasion & Bride */}
      <section className="mt-20 border-t border-white/10 pt-16">
        <div className="max-w-2xl">
          <p className="text-xs tracking-[0.28em] text-gold-champagne uppercase">
            Shop by Occasion &amp; Bride
          </p>
          <h2 className="font-editorial mt-3 text-3xl text-ivory sm:text-4xl">
            Curated for Every Milestone
          </h2>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {OCCASIONS.map((occ) => (
            <div
              key={occ.id}
              className="showroom-glass flex flex-col justify-between rounded-sm p-6"
            >
              <div>
                <h3 className="font-editorial text-2xl text-ivory">
                  {occ.label}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-secondary">
                  {occ.description}
                </p>
              </div>
              <a
                href={buildGeneralEnquiryLink(`${occ.label} Jewellery`)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex h-11 items-center justify-center border border-gold-antique/50 px-5 text-xs tracking-[0.18em] text-gold-champagne uppercase transition hover:bg-gold-antique/10"
              >
                Enquire on WhatsApp
              </a>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
