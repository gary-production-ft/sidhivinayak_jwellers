"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { BRAND_CONFIG } from "@/data/brand";

const NAV_LINKS = [
  { href: "/collections", label: "Collections" },
  { href: "/our-story", label: "Our Story" },
  { href: "/craftsmanship", label: "Craftsmanship" },
  { href: "/showroom", label: "Showroom" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-obsidian/85 backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-10">
        <Link
          href="/"
          className="font-editorial text-xl tracking-[0.18em] text-ivory uppercase sm:text-2xl"
        >
          {BRAND_CONFIG.name}
        </Link>

        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-8 md:flex"
        >
          {NAV_LINKS.map((link) => {
            const active = pathname === link.href || pathname.startsWith(`${link.href}/`);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`text-xs tracking-[0.2em] uppercase transition ${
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

        <div className="hidden md:block">
          <Link
            href="/showroom#appointment"
            className="inline-flex h-11 items-center border border-gold-antique/50 px-5 text-xs tracking-[0.2em] text-gold-champagne uppercase transition hover:bg-gold-antique/10"
          >
            Book Visit
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          className="flex h-11 w-11 items-center justify-center text-ivory md:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="border-t border-white/10 bg-graphite px-6 py-6 md:hidden"
        >
          <div className="flex flex-col gap-4">
            {NAV_LINKS.map((link) => (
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
              Visit Our Showroom
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
