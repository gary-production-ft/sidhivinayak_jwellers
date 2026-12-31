"use client";

import { useState } from "react";
import { MessageCircle, Ruler } from "lucide-react";
import { buildProductEnquiryLink } from "@/lib/whatsapp";

const INDIAN_RING_SIZES = [
  "Size 8 (15.3 mm)",
  "Size 10 (15.9 mm)",
  "Size 12 (16.5 mm)",
  "Size 14 (17.2 mm)",
  "Size 16 (17.8 mm)",
  "Size 18 (18.5 mm)",
  "Size 20 (19.1 mm)",
  "Size 22 (19.8 mm)",
  "Unsure — Measure in Store",
];

export function RingEnquiryOptions({
  product,
}: {
  product: {
    name: string;
    id: string;
    collectionName: string;
    slug: string;
  };
}) {
  const [ringSize, setRingSize] = useState(INDIAN_RING_SIZES[2]);
  const [engraving, setEngraving] = useState("");
  const [showGuide, setShowGuide] = useState(false);

  const customMessage = [
    "Hello! I discovered this ring on your website.",
    "",
    `Product: ${product.name}`,
    `Product ID: ${product.id}`,
    `Collection: ${product.collectionName}`,
    `Ring Size: ${ringSize}`,
    ...(engraving.trim() ? [`Engraving Request: ${engraving.trim()}`] : []),
    "",
    "I would like to know more about this product and its availability.",
  ].join("\n");

  const whatsappHref = buildProductEnquiryLink({
    ...product,
    customMessage,
  });

  return (
    <div className="space-y-4">
      <div className="rounded-sm border border-white/10 bg-graphite/50 p-4 space-y-3">
        <div className="flex items-center justify-between">
          <label
            htmlFor="ring-size-select"
            className="text-xs tracking-[0.18em] text-secondary uppercase"
          >
            Indian Ring Size
          </label>
          <button
            type="button"
            onClick={() => setShowGuide((g) => !g)}
            className="inline-flex items-center gap-1.5 text-xs text-gold-champagne hover:underline"
          >
            <Ruler className="h-3.5 w-3.5" />
            <span>{showGuide ? "Hide Size Guide" : "Ring Size Guide"}</span>
          </button>
        </div>

        <select
          id="ring-size-select"
          value={ringSize}
          onChange={(e) => setRingSize(e.target.value)}
          className="h-11 w-full rounded-sm border border-white/15 bg-obsidian px-3 text-sm text-ivory focus:border-gold-champagne focus:outline-none"
        >
          {INDIAN_RING_SIZES.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>

        {showGuide && (
          <div className="rounded-sm border border-white/10 bg-obsidian p-3 text-xs leading-relaxed text-secondary">
            Measure the inside diameter of a well-fitting ring in millimetres,
            or select &ldquo;Unsure — Measure in Store&rdquo; for complimentary
            sizing at our Ghoti Budruk showroom.
          </div>
        )}

        <div>
          <label
            htmlFor="ring-engraving"
            className="mb-1.5 block text-xs tracking-[0.18em] text-secondary uppercase"
          >
            Engraving Request (Optional)
          </label>
          <input
            id="ring-engraving"
            type="text"
            maxLength={24}
            value={engraving}
            onChange={(e) => setEngraving(e.target.value)}
            placeholder="Initials or date (max 24 chars)"
            className="h-11 w-full rounded-sm border border-white/15 bg-obsidian px-3 text-sm text-ivory placeholder:text-muted focus:border-gold-champagne focus:outline-none"
          />
        </div>
      </div>

      <a
        href={whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        className="flex h-13 w-full items-center justify-center gap-2.5 bg-gold-antique px-6 text-xs font-medium tracking-[0.22em] text-obsidian uppercase transition hover:bg-gold-champagne"
      >
        <MessageCircle className="h-4 w-4" />
        <span>Enquire on WhatsApp</span>
      </a>
    </div>
  );
}
