import { SHOWROOM_INFO } from "@/data/showroom";
import { SITE_URL } from "@/lib/config";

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
  visitType: "Store Visit" | "Video Call";
  preferredDate: string;
  preferredTime: string;
  category: string;
  additionalMessage?: string;
}

export function buildAppointmentEnquiryLink(
  payload: AppointmentEnquiryPayload
): string {
  const lines = [
    `Hello! I would like to request a ${payload.visitType.toLowerCase()} appointment at ${SHOWROOM_INFO.brandName}.`,
    "",
    `Name: ${payload.customerName}`,
    `Mobile: ${payload.mobileNumber}`,
    `Visit Type: ${payload.visitType}`,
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

export function buildVisitListEnquiryLink(
  items: { id: string; name: string; collectionName: string; slug: string }[]
): string {
  const lines = [
    `Hello! I have saved ${items.length} piece(s) in my Store Visit List on ${SHOWROOM_INFO.brandName}:`,
    "",
    ...items.map(
      (item, idx) =>
        `${idx + 1}. ${item.name} (${item.id} · ${item.collectionName}) — ${SITE_URL}/jewellery/${item.slug}`
    ),
    "",
    "I would like to enquire about these pieces and schedule a viewing.",
  ];
  return buildWhatsAppLink(lines.join("\n"));
}
