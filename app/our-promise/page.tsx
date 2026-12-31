import { BRAND_CONFIG } from "@/data/brand";
import { STORE_POLICIES } from "@/data/policies";
import { buildPageMetadata } from "@/lib/seo";
import { buildGeneralEnquiryLink } from "@/lib/whatsapp";
import { OldGoldEstimator } from "@/components/exchange/OldGoldEstimator";

export const metadata = buildPageMetadata({
  title: "Our Promise",
  description: `Hallmarking, certification, exchange, buyback, and repair policies at ${BRAND_CONFIG.name}.`,
  path: "/our-promise",
});

export default function OurPromisePage() {
  const sections = [
    STORE_POLICIES.hallmarking,
    STORE_POLICIES.certification,
    STORE_POLICIES.exchange,
    STORE_POLICIES.buyback,
    STORE_POLICIES.repairs,
  ].filter((s): s is NonNullable<typeof s> => Boolean(s));

  return (
    <div className="mx-auto max-w-5xl px-6 py-20 lg:px-10">
      <p className="text-xs tracking-[0.28em] text-gold-champagne uppercase">
        Transparency &amp; Trust
      </p>
      <h1 className="font-editorial mt-3 text-4xl text-ivory sm:text-5xl">
        Our Promise
      </h1>
      <p className="mt-4 max-w-2xl text-base leading-relaxed text-secondary">
        Verified store policies on hallmarking, certification, exchange,
        buyback, and repairs.
      </p>

      {sections.length === 0 ? (
        <div className="showroom-glass mt-12 rounded-sm p-8">
          <p className="text-sm leading-relaxed text-secondary">
            Policy details are shared directly at our showroom or via WhatsApp
            concierge.
          </p>
          <a
            href={buildGeneralEnquiryLink("Store Policies & Hallmarking")}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex h-11 items-center bg-gold-antique px-6 text-xs font-medium tracking-[0.2em] text-obsidian uppercase transition hover:bg-gold-champagne"
          >
            Enquire on WhatsApp
          </a>
        </div>
      ) : (
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {sections.map((section) => (
            <div key={section.title} className="showroom-glass rounded-sm p-7">
              <h2 className="font-editorial text-2xl text-ivory">
                {section.title}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-secondary">
                {section.summary}
              </p>
            </div>
          ))}
        </div>
      )}
      <OldGoldEstimator />
    </div>
  );
}
