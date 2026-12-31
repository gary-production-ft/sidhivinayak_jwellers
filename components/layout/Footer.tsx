import Link from "next/link";
import { BRAND_CONFIG } from "@/data/brand";
import { SHOWROOM_INFO } from "@/data/showroom";
import { buildGeneralEnquiryLink } from "@/lib/whatsapp";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-obsidian pt-16 pb-24 md:pb-12">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid gap-12 md:grid-cols-3">
          <div>
            <p className="font-editorial text-2xl tracking-[0.16em] text-ivory uppercase">
              {BRAND_CONFIG.name}
            </p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-secondary">
              {BRAND_CONFIG.description}
            </p>
          </div>

          <div>
            <h2 className="text-xs tracking-[0.22em] text-gold-champagne uppercase">
              Explore
            </h2>
            <ul className="mt-4 space-y-3 text-sm text-secondary">
              <li>
                <Link href="/collections" className="hover:text-ivory">
                  Collections
                </Link>
              </li>
              <li>
                <Link href="/our-story" className="hover:text-ivory">
                  Our Story
                </Link>
              </li>
              <li>
                <Link href="/craftsmanship" className="hover:text-ivory">
                  Craftsmanship
                </Link>
              </li>
              <li>
                <Link href="/showroom" className="hover:text-ivory">
                  Physical Showroom
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-ivory">
                  Contact &amp; Enquiry
                </Link>
              </li>
              <li>
                <Link href="/our-promise" className="hover:text-ivory">
                  Our Promise
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="hover:text-ivory">
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-xs tracking-[0.22em] text-gold-champagne uppercase">
              Showroom
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-secondary">
              {SHOWROOM_INFO.addressLine1}
              <br />
              {SHOWROOM_INFO.city}, {SHOWROOM_INFO.state}
            </p>
            <p className="mt-3 text-sm text-secondary">
              {SHOWROOM_INFO.businessHours[0].days}:{" "}
              {SHOWROOM_INFO.businessHours[0].hours}
            </p>
            <a
              href={buildGeneralEnquiryLink("Showroom & Collections")}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex h-11 items-center border border-gold-antique/50 px-5 text-xs tracking-[0.2em] text-gold-champagne uppercase transition hover:bg-gold-antique/10"
            >
              Enquire on WhatsApp
            </a>
          </div>
        </div>

        <div className="gold-hairline mt-12 opacity-40" />
        <div className="mt-6 flex flex-col items-start justify-between gap-4 text-xs text-muted sm:flex-row sm:items-center">
          <p>
            &copy; 2026 {BRAND_CONFIG.name}. All rights
            reserved.
          </p>
          <p>3D Jewellery Showroom · WhatsApp-First Concierge</p>
        </div>
      </div>
    </footer>
  );
}
