import { BRAND_CONFIG } from "@/data/brand";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Privacy Policy",
  description: `Privacy policy for ${BRAND_CONFIG.name}.`,
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-20 lg:px-10">
      <p className="text-xs tracking-[0.28em] text-gold-champagne uppercase">
        Legal
      </p>
      <h1 className="font-editorial mt-3 text-4xl text-ivory">
        Privacy Policy
      </h1>
      <div className="mt-8 space-y-5 text-sm leading-relaxed text-secondary">
        <p>
          {BRAND_CONFIG.name} respects your privacy. This website does not
          process online payments or store payment card information.
        </p>
        <p>
          When you choose to enquire about a piece or request a showroom
          appointment, your browser opens WhatsApp with a pre-filled message
          draft. No enquiry is transmitted until you explicitly press Send
          within WhatsApp.
        </p>
        <p>
          If you use the Store Visit List, up to five saved pieces are stored
          locally in your browser&apos;s localStorage on your device so you can
          review or send them together on WhatsApp. This list is never uploaded
          to a server.
        </p>
        <p>
          For questions regarding your personal information, please contact our
          showroom directly.
        </p>
      </div>
    </div>
  );
}
