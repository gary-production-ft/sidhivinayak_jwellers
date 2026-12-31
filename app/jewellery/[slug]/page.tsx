import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MessageCircle } from "lucide-react";
import {
  getVisibleProducts,
  getProductBySlug,
  getRelatedProducts,
} from "@/data/products";
import { buildPageMetadata } from "@/lib/seo";
import { buildProductEnquiryLink } from "@/lib/whatsapp";
import { GOLD_RATES } from "@/data/rates";
import { calculatePriceEstimate } from "@/lib/pricing";
import { ProductDetailClient } from "@/components/products/ProductDetailClient";
import { VisitListButton } from "@/components/visit-list/VisitListButton";
import { RingEnquiryOptions } from "@/components/products/RingEnquiryOptions";

export function generateStaticParams() {
  const visible = getVisibleProducts();
  return visible.length > 0
    ? visible.map((p) => ({ slug: p.slug }))
    : [{ slug: "coming-soon" }];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return {};
  return buildPageMetadata({
    title: product.seoTitle,
    description: product.seoDescription,
    path: `/jewellery/${product.slug}`,
  });
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const related = getRelatedProducts(product, 3);
  const priceEstimate = calculatePriceEstimate(product, GOLD_RATES);
  const whatsappHref = buildProductEnquiryLink({
    name: product.name,
    id: product.id,
    collectionName: product.collectionName,
    slug: product.slug,
    customMessage: product.whatsappEnquiryMessage,
  });

  return (
    <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10">
      <nav
        aria-label="Breadcrumb"
        className="text-xs tracking-[0.18em] text-secondary uppercase"
      >
        <Link href="/collections" className="hover:text-ivory">
          Collections
        </Link>
        <span className="mx-2 text-muted">/</span>
        <Link
          href={`/collections/${product.collectionSlug}`}
          className="hover:text-ivory"
        >
          {product.collectionName}
        </Link>
        <span className="mx-2 text-muted">/</span>
        <span className="text-gold-champagne">{product.name}</span>
      </nav>

      <div className="mt-10 grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <ProductDetailClient product={product} />
        </div>

        <div className="flex flex-col justify-between lg:col-span-5">
          <div>
            <p className="text-xs tracking-[0.24em] text-gold-champagne uppercase">
              {product.collectionName} · {product.id}
            </p>
            <h1 className="font-editorial mt-3 text-4xl text-ivory sm:text-5xl">
              {product.name}
            </h1>
            {priceEstimate ? (
              <div className="mt-5 rounded-sm border border-white/10 bg-graphite/50 p-4 text-sm">
                <p className="text-xs tracking-[0.2em] text-gold-champagne uppercase">
                  Indicative Price Estimate
                </p>
                <dl className="mt-3 space-y-1.5 text-secondary">
                  <div className="flex justify-between">
                    <dt>Metal Value</dt>
                    <dd className="text-ivory">₹{priceEstimate.metalValue.toLocaleString("en-IN")}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt>Stones</dt>
                    <dd className="text-ivory">₹{priceEstimate.stoneValue.toLocaleString("en-IN")}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt>Making Charges</dt>
                    <dd className="text-ivory">₹{priceEstimate.makingCharges.toLocaleString("en-IN")}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt>GST</dt>
                    <dd className="text-ivory">₹{priceEstimate.gst.toLocaleString("en-IN")}</dd>
                  </div>
                  <div className="flex justify-between border-t border-white/10 pt-2 font-medium text-gold-champagne">
                    <dt>Estimated Total</dt>
                    <dd>₹{priceEstimate.total.toLocaleString("en-IN")}</dd>
                  </div>
                </dl>
              </div>
            ) : (
              <p className="mt-4 text-lg text-gold-champagne">
                {product.price || "Enquire for Price"}
              </p>
            )}
            <p className="mt-5 text-base leading-relaxed text-secondary">
              {product.detailedDescription}
            </p>

            <div className="mt-8 border-t border-white/10 pt-6">
              <h2 className="text-xs tracking-[0.22em] text-ivory uppercase">
                Specifications
              </h2>
              <dl className="mt-4 divide-y divide-white/10">
                {product.purity && (
                  <div className="flex justify-between py-3 text-sm">
                    <dt className="text-secondary">Purity</dt>
                    <dd className="text-ivory">{product.purity}</dd>
                  </div>
                )}
                {product.grossWeight && (
                  <div className="flex justify-between py-3 text-sm">
                    <dt className="text-secondary">Gross Weight</dt>
                    <dd className="text-ivory">{product.grossWeight}</dd>
                  </div>
                )}
                {product.netWeight && (
                  <div className="flex justify-between py-3 text-sm">
                    <dt className="text-secondary">Net Weight</dt>
                    <dd className="text-ivory">{product.netWeight}</dd>
                  </div>
                )}
                {product.stoneDetails && (
                  <div className="flex justify-between py-3 text-sm">
                    <dt className="text-secondary">Stone Details</dt>
                    <dd className="text-ivory">{product.stoneDetails}</dd>
                  </div>
                )}
                {product.hallmarkId && (
                  <div className="flex justify-between py-3 text-sm">
                    <dt className="text-secondary">Hallmark ID</dt>
                    <dd className="text-ivory">{product.hallmarkId}</dd>
                  </div>
                )}
                {product.occasions && product.occasions.length > 0 && (
                  <div className="flex justify-between py-3 text-sm">
                    <dt className="text-secondary">Occasions</dt>
                    <dd className="text-ivory">{product.occasions.join(", ")}</dd>
                  </div>
                )}
                {product.communities && product.communities.length > 0 && (
                  <div className="flex justify-between py-3 text-sm">
                    <dt className="text-secondary">Communities</dt>
                    <dd className="text-ivory">{product.communities.join(", ")}</dd>
                  </div>
                )}
                {product.specifications.map((spec) => (
                  <div
                    key={spec.label}
                    className="flex justify-between py-3 text-sm"
                  >
                    <dt className="text-secondary">{spec.label}</dt>
                    <dd className="text-ivory">{spec.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          <div className="mt-10 space-y-3">
            {product.category.toLowerCase().includes("ring") ? (
              <RingEnquiryOptions
                product={{
                  name: product.name,
                  id: product.id,
                  collectionName: product.collectionName,
                  slug: product.slug,
                }}
              />
            ) : (
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-13 w-full items-center justify-center gap-2.5 bg-gold-antique px-6 text-xs font-medium tracking-[0.22em] text-obsidian uppercase transition hover:bg-gold-champagne"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Enquire on WhatsApp</span>
              </a>
            )}
            <VisitListButton
              item={{
                id: product.id,
                name: product.name,
                slug: product.slug,
                collectionName: product.collectionName,
              }}
            />
            <Link
              href="/showroom#appointment"
              className="flex h-12 w-full items-center justify-center border border-white/20 px-6 text-xs tracking-[0.2em] text-ivory uppercase transition hover:border-gold-champagne hover:text-gold-champagne"
            >
              Book Private Showroom Viewing
            </Link>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-24 border-t border-white/10 pt-16">
          <h2 className="font-editorial text-3xl text-ivory">
            Related Creations
          </h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-3">
            {related.map((item) => (
              <Link
                key={item.id}
                href={`/jewellery/${item.slug}`}
                className="group overflow-hidden rounded-sm border border-white/10 bg-graphite/40 transition hover:border-gold-antique/50"
              >
                <div className="relative aspect-square w-full overflow-hidden">
                  <Image
                    src={item.imageGallery[0]}
                    alt={item.name}
                    fill
                    className="object-cover transition duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="p-5">
                  <p className="text-[11px] tracking-[0.2em] text-secondary uppercase">
                    {item.collectionName}
                  </p>
                  <h3 className="font-editorial mt-1.5 text-xl text-ivory">
                    {item.name}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
