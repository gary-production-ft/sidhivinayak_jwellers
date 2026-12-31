import { MessageCircle, Phone, Mail } from "lucide-react";
import { SHOWROOM_INFO } from "@/data/showroom";
import { buildPageMetadata } from "@/lib/seo";
import { buildGeneralEnquiryLink } from "@/lib/whatsapp";
import { AppointmentForm } from "@/components/forms/AppointmentForm";
import { BRAND_CONFIG } from "@/data/brand";

export const metadata = buildPageMetadata({
  title: "Contact & Enquiry",
  description: `Connect with ${BRAND_CONFIG.name} via WhatsApp, phone, or schedule a private showroom appointment.`,
  path: "/contact",
});

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-7xl px-6 py-20 lg:px-10">
      <div className="max-w-2xl">
        <p className="text-xs tracking-[0.28em] text-gold-champagne uppercase">
          Concierge
        </p>
        <h1 className="font-editorial mt-3 text-4xl text-ivory sm:text-5xl">
          Contact &amp; Private Enquiry
        </h1>
        <p className="mt-4 text-base leading-relaxed text-secondary">
          Our showroom team is available to assist with product availability,
          bespoke customisations, and private viewing appointments.
        </p>
      </div>

      <div className="mt-14 grid gap-10 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-5">
          <div className="showroom-glass space-y-5 rounded-sm p-7">
            <div className="flex items-start gap-4">
              <Phone className="mt-0.5 h-5 w-5 text-gold-champagne" />
              <div>
                <p className="text-xs tracking-[0.2em] text-secondary uppercase">
                  Telephone
                </p>
                <p className="mt-1 text-sm text-ivory">
                  {SHOWROOM_INFO.contactNumber}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <Mail className="mt-0.5 h-5 w-5 text-gold-champagne" />
              <div>
                <p className="text-xs tracking-[0.2em] text-secondary uppercase">
                  Email
                </p>
                <p className="mt-1 text-sm text-ivory">{SHOWROOM_INFO.email}</p>
              </div>
            </div>

            <a
              href={buildGeneralEnquiryLink("General Jewellery Enquiry")}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 flex h-12 w-full items-center justify-center gap-2 bg-gold-antique px-6 text-xs font-medium tracking-[0.2em] text-obsidian uppercase transition hover:bg-gold-champagne"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>
        </div>

        <div className="lg:col-span-7">
          <AppointmentForm />
        </div>
      </div>
    </div>
  );
}
