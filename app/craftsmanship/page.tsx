import Link from "next/link";
import { buildPageMetadata } from "@/lib/seo";
import { Reveal } from "@/components/animations/Reveal";
import { BRAND_CONFIG } from "@/data/brand";

export const metadata = buildPageMetadata({
  title: "Craftsmanship",
  description: `Explore the artistry, hand-finishing, and precision behind every creation at ${BRAND_CONFIG.name}.`,
  path: "/craftsmanship",
});

const STAGES = [
  {
    step: "01",
    title: "Architectural Design",
    description:
      "Every piece begins with proportion studies balancing visual presence, comfort, and structural longevity.",
  },
  {
    step: "02",
    title: "Hand-Finished Metalwork",
    description:
      "Skilled artisans shape, solder, and polish each setting to achieve crisp edges and warm reflections.",
  },
  {
    step: "03",
    title: "Precision Stone Setting",
    description:
      "Diamonds and gemstones are individually seated under magnification for security and optimal light return.",
  },
];

export default function CraftsmanshipPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-20 lg:px-10">
      <p className="text-xs tracking-[0.28em] text-gold-champagne uppercase">
        Atelier &amp; Karigari
      </p>
      <h1 className="font-editorial mt-3 text-4xl text-ivory sm:text-5xl">
        Craftsmanship Without Compromise
      </h1>
      <p className="mt-5 max-w-2xl text-base leading-relaxed text-secondary">
        Our creations are shaped by time-honoured Indian karigari and
        contemporary engineering, ensuring every heirloom endures across
        generations.
      </p>

      <div className="mt-14 grid gap-8 md:grid-cols-3">
        {STAGES.map((stage, idx) => (
          <Reveal key={stage.step} delay={idx * 0.06}>
            <div className="showroom-glass h-full rounded-sm p-8 transition hover:-translate-y-0.5 hover:border-gold-antique/40">
              <p className="text-xs tracking-[0.26em] text-gold-champagne">
                {stage.step}
              </p>
              <h2 className="font-editorial mt-3 text-2xl text-ivory">
                {stage.title}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-secondary">
                {stage.description}
              </p>
            </div>
          </Reveal>
        ))}
      </div>

      <div className="mt-14">
        <Link
          href="/collections"
          className="inline-flex h-12 items-center bg-gold-antique px-7 text-xs font-medium tracking-[0.22em] text-obsidian uppercase transition hover:bg-gold-champagne"
        >
          View Signature Pieces
        </Link>
      </div>
    </div>
  );
}
