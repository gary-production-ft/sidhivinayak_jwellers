import { ShowroomInfo } from "../types";

/**
 * PLACEHOLDER SHOWROOM CONFIGURATION
 * Replace with verified showroom address, phone, hours, and Google Maps link
 * before production launch.
 */
export const SHOWROOM_INFO: ShowroomInfo = {
  brandName: "Sidhivinnayak Jwellers",
  tagline: "Private Showroom & Flagship Salon",
  addressLine1: "[Showroom Street Address Placeholder]",
  addressLine2: "[Landmark / District Placeholder]",
  city: "[City]",
  state: "[State]",
  postalCode: "[PIN Code]",
  country: "India",
  contactNumber: "+91 77965 97011",
  whatsappNumber:
    process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "917796597011",
  email: "concierge@sidhivinnayakjwellers.example.com",
  businessHours: [
    { days: "Monday – Saturday", hours: "11:00 AM – 8:30 PM" },
    { days: "Sunday", hours: "12:00 PM – 7:00 PM (By Appointment)" },
  ],
  googleMapsUrl: "https://maps.google.com/?q=India",
  storePhotographs: [
    {
      src: "/images/showroom-placeholder-1.svg",
      alt: "Sidhivinnayak Jwellers flagship showroom interior",
    },
    {
      src: "/images/showroom-placeholder-2.svg",
      alt: "Private bridal consultation lounge",
    },
  ],
  isPlaceholderConfig: true,
};
