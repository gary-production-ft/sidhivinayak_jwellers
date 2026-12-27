import { ShowroomInfo } from "../types";

export const SHOWROOM_INFO: ShowroomInfo = {
  brandName: "Siddhivinayak Jewellers Tupsakhare and Sons",
  tagline: "Private Showroom & Flagship Salon",
  addressLine1: "Navnath Nagar",
  addressLine2: "Ghoti Budruk",
  city: "Ghoti Budruk",
  state: "Maharashtra",
  postalCode: "422402",
  country: "India",
  contactNumber: "+91 77965 97011",
  whatsappNumber:
    process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "917796597011",
  email: "concierge@sidhivinayakjwellers.example.com",
  businessHours: [
    { days: "Monday – Sunday", hours: "9:30 AM – 8:30 PM" },
  ],
  googleMapsUrl: "https://share.google/bIfCQglH6ou99lIa1",
  storePhotographs: [
    {
      src: "/images/showroom-placeholder-1.svg",
      alt: "Siddhivinayak Jewellers Tupsakhare and Sons flagship showroom interior",
    },
    {
      src: "/images/showroom-placeholder-2.svg",
      alt: "Private bridal consultation lounge",
    },
  ],
  isPlaceholderConfig: false,
};
