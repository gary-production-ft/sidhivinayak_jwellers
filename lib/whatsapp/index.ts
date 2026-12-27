import { SHOWROOM_INFO } from "@/data/showroom";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://sidhivinnayakjwellers.example.com";

export function getWhatsAppBaseUrl(): string {
  const raw =
    process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || SHOWROOM_INFO.whatsappNumber;
  const digitsOnly = raw.replace(/\D/g, "");
  return `https://wa.me/${digitsOnly}`;
}

export function buildWhatsAppLink(message: string): string {
  return `${getWhatsAppBaseUrl()}?text=${encodeURIComponent(message)}`;
}

export function buildGeneralEnquiryLink(context?: string): string {
  const msg = context
    ? `Hello! I am visiting the ${SHOWROOM_INFO.brandName} website and would like assistance regarding: ${context}.`
    : `Hello! I am visiting the ${SHOWROOM_INFO.brandName} website and would like to enquire about your jewellery collections.`;
  return buildWhatsAppLink(msg);
}

export function buildCollectionEnquiryLink(collectionName: string): string {
  const msg = [
    `Hello! I discovered the ${collectionName} collection on ${SHOWROOM_INFO.brandName}.`,
    "",
    `I would like to know more about the pieces available in this collection and schedule a viewing.`,
  ].join("\n");
  return buildWhatsAppLink(msg);
}

export function buildProductEnquiryLink(params: {
  name: string;
  id: string;
  collectionName: string;
  slug: string;
  customMessage?: string;
}): string {
  const productUrl = `${SITE_URL}/jewellery/${params.slug}`;
  const msg =
    params.customMessage ||
    [
      "Hello! I discovered this jewellery on your website.",
      "",
      `Product: ${params.name}`,
      `Product ID: ${params.id}`,
      `Collection: ${params.collectionName}`,
      `Product URL: ${productUrl}`,
      "",
      "I would like to know more about this product and its availability.",
      "Please assist me with the details.",
    ].join("\n");

  return buildWhatsAppLink(msg);
}

export interface AppointmentEnquiryPayload {
  customerName: string;
  mobileNumber: string;
  preferredDate: string;
  preferredTime: string;
  category: string;
  additionalMessage?: string;
}

export function buildAppointmentEnquiryLink(
  payload: AppointmentEnquiryPayload
): string {
  const lines = [
    `Hello! I would like to request a private showroom appointment at ${SHOWROOM_INFO.brandName}.`,
    "",
    `Name: ${payload.customerName}`,
    `Mobile: ${payload.mobileNumber}`,
    `Preferred Date: ${payload.preferredDate}`,
    `Preferred Time: ${payload.preferredTime}`,
    `Jewellery Category: ${payload.category}`,
  ];

  if (payload.additionalMessage?.trim()) {
    lines.push(`Notes: ${payload.additionalMessage.trim()}`);
  }

  lines.push("", "Please confirm showroom availability.");
  return buildWhatsAppLink(lines.join("\n"));
}
