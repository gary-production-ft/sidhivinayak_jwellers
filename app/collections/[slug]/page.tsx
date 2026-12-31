import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { COLLECTIONS, getCollectionBySlug } from "@/data/collections";
import { getProductsByCollection } from "@/data/products";
import { buildPageMetadata } from "@/lib/seo";
import { buildCollectionEnquiryLink } from "@/lib/whatsapp";

export function generateStaticParams() {
  return COLLECTIONS.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const collection = getCollectionBySlug(slug);
  if (!collection) return {};
  return buildPageMetadata({
    title: collection.name,
    description: collection.description,
    path: `/collections/${collection.slug}`,
  });
}

export default async function CollectionDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const collection = getCollectionBySlug(slug);
  if (!collection) notFound();

  const products = getProductsByCollection(collection.slug);

  return (
    <div className="mx-auto max-w-7xl px-6 py-20 lg:px-10">
      <nav aria-label="Breadcrumb" className="text-xs tracking-[0.18em] text-secondary uppercase">
        <Link href="/collections" className="hover:text-ivory">
          Collections
        </Link>
        <span className="mx-2 text-muted">/</span>
        <span className="text-gold-champagne">{collection.name}</span>
      </nav>

      <div className="mt-8 flex flex-col justify-between gap-6 border-b border-white/10 pb-10 md:flex-row md:items-end">
        <div className="max-w-2xl">
          <p className="text-xs tracking-[0.26em] text-gold-champagne uppercase">
            {collection.subtitle}
          </p>
          <h1 className="font-editorial mt-3 text-4xl text-ivory sm:text-5xl">
            {collection.name}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-secondary">
            {collection.description}
          </p>
        </div>

        <a
          href={buildCollectionEnquiryLink(collection.name)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-12 shrink-0 items-center border border-gold-antique/50 px-6 text-xs tracking-[0.2em] text-gold-champagne uppercase transition hover:bg-gold-antique/10"
        >
          Enquire About Collection
        </a>
      </div>

      {products.length === 0 ? (
        <div className="showroom-glass my-12 rounded-sm p-10 text-center">
          <p className="text-base text-secondary">
            Pieces for <span className="text-ivory">{collection.name}</span> are
            available for private viewing in our showroom.
          </p>
          <a
            href={buildCollectionEnquiryLink(collection.name)}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex h-12 items-center bg-gold-antique px-7 text-xs font-medium tracking-[0.2em] text-obsidian uppercase transition hover:bg-gold-champagne"
          >
            Enquire on WhatsApp
          </a>
        </div>
      ) : (
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <Link
              key={product.id}
              href={`/jewellery/${product.slug}`}
              className="group flex flex-col overflow-hidden rounded-sm border border-white/10 bg-graphite/40 transition hover:border-gold-antique/50"
            >
              <div className="relative aspect-square w-full overflow-hidden">
                <Image
                  src={product.imageGallery[0]}
                  alt={product.name}
                  fill
                  className="object-cover transition duration-700 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <p className="text-[11px] tracking-[0.2em] text-secondary uppercase">
                    {product.category} · {product.id}
                  </p>
                  <h2 className="font-editorial mt-2 text-2xl text-ivory">
                    {product.name}
                  </h2>
                  <p className="mt-2 text-sm text-secondary">
                    {product.shortDescription}
                  </p>
                </div>
                <p className="mt-5 text-xs tracking-[0.18em] text-gold-champagne uppercase">
                  {product.price || "Enquire for Price"}
                </p>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
