import { SITE_CONFIG } from "./config";

export type WhatsAppIntent = "general" | "custom" | "enquiry" | "order";

interface BuildWhatsAppUrlOptions {
  intent?: WhatsAppIntent;
  artworkName?: string;
  artworkSlug?: string;
  customMessage?: string;
}

/**
 * Builds a properly URL-encoded WhatsApp click-to-chat URL (wa.me).
 */
export function buildWhatsAppUrl({
  intent = "general",
  artworkName,
  artworkSlug,
  customMessage,
}: BuildWhatsAppUrlOptions = {}): string {
  const number = SITE_CONFIG.whatsappNumber;
  let message = customMessage || SITE_CONFIG.defaultMessages.general;

  if (!customMessage) {
    const productUrl = artworkSlug
      ? `${SITE_CONFIG.siteUrl.replace(/\/$/, "")}/shop/${artworkSlug}/`
      : SITE_CONFIG.siteUrl;

    if (intent === "custom") {
      message = SITE_CONFIG.defaultMessages.customOrder;
    } else if (intent === "enquiry" && artworkName) {
      message = SITE_CONFIG.defaultMessages.productEnquiry(artworkName, productUrl);
    } else if (intent === "order" && artworkName) {
      message = SITE_CONFIG.defaultMessages.productOrder(artworkName, productUrl);
    }
  }

  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}
