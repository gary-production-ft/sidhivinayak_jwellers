"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { BRAND_CONFIG } from "@/data/brand";
import { LOCALE_LABELS, Locale, TRANSLATIONS } from "@/lib/i18n";
import { useLanguage } from "@/components/i18n/LanguageContext";

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const { locale, setLocale } = useLanguage();
  const t = TRANSLATIONS[locale].nav;

  const navLinks = [
    { href: "/collections", label: t.collections },
    { href: "/shubh-aarambh", label: t.shubhAarambh },
    { href: "/our-story", label: t.ourStory },
    { href: "/craftsmanship", label: t.craftsmanship },
    { href: "/showroom", label: t.showroom },
    { href: "/contact", label: t.contact },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-obsidian/85 backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-6 lg:px-10">
        <Link
          href="/"
          className="font-editorial truncate text-lg tracking-[0.14em] text-ivory uppercase sm:text-xl"
        >
          {BRAND_CONFIG.shortName}
        </Link>

        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-6 lg:flex"
        >
          {navLinks.map((link) => {
            const active =
              pathname === link.href || pathname.startsWith(`${link.href}/`);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`text-xs tracking-[0.18em] uppercase transition ${
                  active
                    ? "text-gold-champagne"
                    : "text-secondary hover:text-ivory"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <div
            role="group"
            aria-label="Language"
            className="flex items-center rounded-sm border border-white/15 p-0.5"
          >
            {(Object.keys(LOCALE_LABELS) as Locale[]).map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => setLocale(code)}
                className={`px-2.5 py-1 text-[11px] transition ${
                  locale === code
                    ? "bg-gold-antique text-obsidian font-medium"
                    : "text-secondary hover:text-ivory"
                }`}
              >
                {LOCALE_LABELS[code]}
              </button>
            ))}
          </div>

          <Link
            href="/showroom#appointment"
            className="inline-flex h-11 items-center border border-gold-antique/50 px-5 text-xs tracking-[0.2em] text-gold-champagne uppercase transition hover:bg-gold-antique/10"
          >
            {t.bookVisit}
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          className="flex h-11 w-11 items-center justify-center text-ivory lg:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="border-t border-white/10 bg-graphite px-6 py-6 lg:hidden"
        >
          <div className="mb-4 flex items-center gap-2">
            {(Object.keys(LOCALE_LABELS) as Locale[]).map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => setLocale(code)}
                className={`h-9 rounded-sm border px-3 text-xs transition ${
                  locale === code
                    ? "border-gold-champagne bg-gold-antique text-obsidian font-medium"
                    : "border-white/15 text-secondary"
                }`}
              >
                {LOCALE_LABELS[code]}
              </button>
            ))}
          </div>

          <div className="flex flex-col gap-3">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="flex h-11 items-center text-sm tracking-[0.2em] text-ivory uppercase"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/showroom#appointment"
              onClick={() => setMobileOpen(false)}
              className="mt-2 flex h-11 items-center justify-center border border-gold-antique/60 text-xs tracking-[0.2em] text-gold-champagne uppercase"
            >
              {t.bookVisit}
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
