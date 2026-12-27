import Link from "next/link";
import { BRAND_CONFIG } from "@/data/brand";
import { buildPageMetadata } from "@/lib/seo";
import { Reveal } from "@/components/animations/Reveal";

export const metadata = buildPageMetadata({
  title: "Our Story",
  description:
    "Discover the heritage, values, and architectural vision of Sidhivinnayak Jwellers.",
  path: "/our-story",
});

export default function OurStoryPage() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-20 lg:px-10">
      <p className="text-xs tracking-[0.28em] text-gold-champagne uppercase">
        The Maison
      </p>
      <h1 className="font-editorial mt-3 text-4xl text-ivory sm:text-5xl">
        {BRAND_CONFIG.tagline}
      </h1>
      <p className="mt-6 text-lg leading-relaxed text-secondary">
        {BRAND_CONFIG.description}
      </p>

      <div className="mt-14 grid gap-6 md:grid-cols-3">
        {BRAND_CONFIG.storyPillars.map((pillar, idx) => (
          <Reveal key={pillar.title} delay={idx * 0.06}>
            <div className="showroom-glass h-full rounded-sm p-7 transition hover:-translate-y-0.5 hover:border-gold-antique/40">
              <h2 className="font-editorial text-2xl text-ivory">
                {pillar.title}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-secondary">
                {pillar.description}
              </p>
            </div>
          </Reveal>
        ))}
      </div>

      <div className="mt-14 flex flex-wrap gap-4">
        <Link
          href="/collections"
          className="inline-flex h-12 items-center bg-gold-antique px-7 text-xs font-medium tracking-[0.22em] text-obsidian uppercase transition hover:bg-gold-champagne"
        >
          Explore Collections
        </Link>
        <Link
          href="/showroom"
          className="inline-flex h-12 items-center border border-white/25 px-7 text-xs tracking-[0.22em] text-ivory uppercase transition hover:border-gold-champagne hover:text-gold-champagne"
        >
          Visit Our Showroom
        </Link>
      </div>
    </div>
  );
}
