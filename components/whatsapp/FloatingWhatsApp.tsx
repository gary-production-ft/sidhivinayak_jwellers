import { MessageCircle } from "lucide-react";
import { buildGeneralEnquiryLink } from "@/lib/whatsapp";

export function FloatingWhatsApp() {
  return (
    <a
      href={buildGeneralEnquiryLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Enquire on WhatsApp"
      className="showroom-glass fixed right-5 bottom-5 z-40 flex h-12 items-center gap-2.5 rounded-full border border-gold-antique/50 px-5 text-xs tracking-[0.18em] text-gold-champagne uppercase shadow-2xl transition hover:border-gold-champagne hover:bg-graphite"
    >
      <MessageCircle className="h-4 w-4" />
      <span className="hidden sm:inline">WhatsApp Concierge</span>
    </a>
  );
}
