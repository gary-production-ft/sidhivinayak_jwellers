import Link from "next/link";
import { BRAND_CONFIG } from "@/data/brand";
import { MUHURAT_DATES } from "@/data/muhurat";
import { buildPageMetadata } from "@/lib/seo";
import { buildGeneralEnquiryLink } from "@/lib/whatsapp";

export const metadata = buildPageMetadata({
  title: "Shubh Aarambh",
  description: `Auspicious gold coins, Ganesh pendants, and first-purchase creations at ${BRAND_CONFIG.name}.`,
  path: "/shubh-aarambh",
});

const SHUBH_ITEMS = [
  {
    title: "24K & 22K Gold Coins",
    description:
      "Auspicious coins for Gudi Padwa, Akshaya Tritiya, Diwali, and family blessings.",
  },
  {
    title: "Ganesh & Auspicious Pendants",
    description:
      "Finely crafted devotional pendants designed for daily wear and new beginnings.",
  },
  {
    title: "First-Purchase Keepsakes",
    description:
      "Thoughtfully proportioned rings, chains, and gifting pieces for milestone moments.",
  },
];

export default function ShubhAarambhPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-20 lg:px-10">
      <p className="text-xs tracking-[0.28em] text-gold-champagne uppercase">
        Auspicious Beginnings
      </p>
      <h1 className="font-editorial mt-3 text-4xl text-ivory sm:text-5xl">
        Shubh Aarambh
      </h1>
      <p className="mt-4 max-w-2xl text-base leading-relaxed text-secondary">
        Dedicated to coins, Ganesh pendants, and meaningful first purchases.
        Enquire on WhatsApp for current weights and showroom availability.
      </p>

      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {SHUBH_ITEMS.map((item) => (
          <div key={item.title} className="showroom-glass rounded-sm p-7">
            <h2 className="font-editorial text-2xl text-ivory">
              {item.title}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-secondary">
              {item.description}
            </p>
          </div>
        ))}
      </div>

      {MUHURAT_DATES.length > 0 && (
        <section className="mt-16 border-t border-white/10 pt-12">
          <h2 className="font-editorial text-3xl text-ivory">
            Muhurat Calendar
          </h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {MUHURAT_DATES.map((m) => (
              <div
                key={`${m.date}-${m.occasion}`}
                className="rounded-sm border border-white/10 bg-graphite/50 p-5"
              >
                <p className="text-xs tracking-[0.2em] text-gold-champagne uppercase">
                  {m.date}
                </p>
                <p className="font-editorial mt-1.5 text-xl text-ivory">
                  {m.occasion}
                </p>
                {m.timing && (
                  <p className="mt-1 text-xs text-secondary">{m.timing}</p>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      <div className="mt-12 flex flex-wrap gap-4">
        <a
          href={buildGeneralEnquiryLink("Shubh Aarambh — Coins & Ganesh Pendants")}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-12 items-center bg-gold-antique px-7 text-xs font-medium tracking-[0.2em] text-obsidian uppercase transition hover:bg-gold-champagne"
        >
          Enquire on WhatsApp
        </a>
        <Link
          href="/collections"
          className="inline-flex h-12 items-center border border-white/25 px-7 text-xs tracking-[0.2em] text-ivory uppercase transition hover:border-gold-champagne hover:text-gold-champagne"
        >
          Explore Collections
        </Link>
      </div>
    </div>
  );
}
