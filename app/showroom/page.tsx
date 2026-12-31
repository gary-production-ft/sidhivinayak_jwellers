import Image from "next/image";
import { MapPin, Phone, Clock, MessageCircle } from "lucide-react";
import { SHOWROOM_INFO } from "@/data/showroom";
import { buildPageMetadata } from "@/lib/seo";
import { buildGeneralEnquiryLink } from "@/lib/whatsapp";
import { AppointmentForm } from "@/components/forms/AppointmentForm";
import { BRAND_CONFIG } from "@/data/brand";

export const metadata = buildPageMetadata({
  title: "Physical Showroom",
  description: `Visit the ${BRAND_CONFIG.name} showroom, view business hours, get directions, or book a private appointment.`,
  path: "/showroom",
});

export default function ShowroomPage() {
  return (
    <div className="mx-auto max-w-7xl px-6 py-20 lg:px-10">
      <div className="max-w-2xl">
        <p className="text-xs tracking-[0.28em] text-gold-champagne uppercase">
          {SHOWROOM_INFO.tagline}
        </p>
        <h1 className="font-editorial mt-3 text-4xl text-ivory sm:text-5xl">
          Visit Our Showroom
        </h1>
        <p className="mt-4 text-base leading-relaxed text-secondary">
          Experience our collections in person with private consultation,
          customisation guidance, and dedicated hospitality.
        </p>
      </div>

      <div className="mt-14 grid gap-10 lg:grid-cols-12">
        <div className="space-y-8 lg:col-span-6">
          <div className="showroom-glass space-y-6 rounded-sm p-7">
            <div className="flex items-start gap-4">
              <MapPin className="mt-1 h-5 w-5 shrink-0 text-gold-champagne" />
              <div>
                <h2 className="text-xs tracking-[0.2em] text-gold-champagne uppercase">
                  Address
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-ivory">
                  {SHOWROOM_INFO.addressLine1}
                  <br />
                  {SHOWROOM_INFO.addressLine2}
                  <br />
                  {SHOWROOM_INFO.city}, {SHOWROOM_INFO.state}{" "}
                  {SHOWROOM_INFO.postalCode}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <Clock className="mt-1 h-5 w-5 shrink-0 text-gold-champagne" />
              <div>
                <h2 className="text-xs tracking-[0.2em] text-gold-champagne uppercase">
                  Business Hours
                </h2>
                <div className="mt-2 space-y-1 text-sm text-secondary">
                  {SHOWROOM_INFO.businessHours.map((item) => (
                    <p key={item.days}>
                      <span className="text-ivory">{item.days}:</span>{" "}
                      {item.hours}
                    </p>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <Phone className="mt-1 h-5 w-5 shrink-0 text-gold-champagne" />
              <div>
                <h2 className="text-xs tracking-[0.2em] text-gold-champagne uppercase">
                  Direct Contact
                </h2>
                <p className="mt-2 text-sm text-ivory">
                  {SHOWROOM_INFO.contactNumber}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href={SHOWROOM_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center border border-white/25 px-5 text-xs tracking-[0.2em] text-ivory uppercase transition hover:border-gold-champagne hover:text-gold-champagne"
              >
                Google Maps Directions
              </a>
              <a
                href={buildGeneralEnquiryLink("Showroom Directions & Visit")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center gap-2 bg-gold-antique px-5 text-xs font-medium tracking-[0.2em] text-obsidian uppercase transition hover:bg-gold-champagne"
              >
                <MessageCircle className="h-4 w-4" />
                <span>WhatsApp Showroom</span>
              </a>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {SHOWROOM_INFO.storePhotographs.map((photo) => (
              <div
                key={photo.src}
                className="relative aspect-[4/3] overflow-hidden rounded-sm border border-white/10"
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        </div>

        <div id="appointment" className="lg:col-span-6">
          <AppointmentForm />
        </div>
      </div>
    </div>
  );
}
