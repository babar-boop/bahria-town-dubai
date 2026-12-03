import { PROPERTY_DETAILS } from "../data";

export const SITE_LIVE_ORIGIN = "https://bahriatown-dubai.com";
export const CONTACT_PHONE_DISPLAY = "+971 52 447 4422";
export const CONTACT_PHONE_LOCAL = "52 447 4422";
export const CONTACT_PHONE_TEL = "tel:+971524474422";
export const CONTACT_WHATSAPP_NUMBER = "971524474422";

const LISTING_ITEM_NAMES: Record<string, string> = {
  "waada-altura-1br-hot-offer": "1 BR Waada Altura - Hot Offer",
  "studio-for-sale-in-altura": "Studio Apartment for Sale in Altura at Waada",
  "2-bedroom-apartment-for-sale-in-altura": "2 Bedroom Apartment for Sale in Altura at Waada",
  "studio-apartment-for-sale-in-altura-2": "Studio Apartment for Sale in Altura 2 at Waada",
  "1-bedroom-apartment-for-sale-in-altura-2": "1 Bedroom Apartment for Sale in Altura 2 at Waada",
  "2-bedroom-apartment-for-sale-in-altura-2": "2 Bedroom Apartment for Sale in Altura 2 at Waada",
  "1-bedroom-apartment-for-sale-in-cascada": "1 Bedroom Apartment for Sale in Cascada at Waada",
  "2-bedroom-apartment-for-sale-in-cascada": "2 Bedroom Apartment for Sale in Cascada at Waada",
  "3-bedroom-apartment-for-sale-in-cascada": "3 Bedroom Apartment for Sale in Cascada at Waada",
  "1-bedroom-apartment-for-sale-in-cascada-2": "1 Bedroom Apartment for Sale in Cascada 2 at Waada",
  "2-bedroom-apartment-for-sale-in-cascada-2": "2 Bedroom Apartment for Sale in Cascada 2 at Waada",
  "3-bedroom-apartment-for-sale-in-cascada-2": "3 Bedroom Apartment for Sale in Cascada 2 at Waada",
  "3-bedroom-townhouse-for-sale-in-rayhan": "3 Bedroom Townhouse for Sale in Rayhan 1 at Waada",
  "4-bedroom-townhouse-for-sale-in-rayhan": "4 Bedroom Townhouse for Sale in Rayhan 1 at Waada",
  "4-bedroom-apartment-for-sale-in-raima": "4 Bedroom Villa for Sale in Raima at Waada",
  "4-bedroom-villa-for-sale-in-raiha": "4 Bedroom Villa for Sale in Raiha Villas at Waada",
  "6-bedroom-villa-for-sale-in-raiha": "6 Bedroom Villa for Sale in Raiha Villas at Waada",
};

/**
 * Always builds the live production URL (https://bahriatown-dubai.com<path>),
 * never localhost or 127.0.0.1.
 */
export function buildLivePageUrl(path?: string): string {
  let rawPath = path;
  if (!rawPath && typeof window !== "undefined") {
    rawPath = window.location.pathname;
  }
  const cleanPath = (rawPath || "/").startsWith("/")
    ? rawPath || "/"
    : `/${rawPath}`;
  return `${SITE_LIVE_ORIGIN}${cleanPath}`;
}

/**
 * Builds a WhatsApp wa.me link to +971 52 447 4422 with a pre-filled message
 * including the exact live page/detail URL so the team knows which page the inquiry came from.
 */
export function buildWhatsAppUrl(options?: {
  path?: string;
  itemName?: string;
  message?: string;
}): string {
  const rawPath =
    options?.path || (typeof window !== "undefined" ? window.location.pathname : "/");
  const normalizedPath = rawPath.replace(/\/+$/, "") || "/";
  const liveUrl = buildLivePageUrl(normalizedPath);

  let inferredItem = options?.itemName;
  if (!inferredItem && (normalizedPath.startsWith("/project/") || normalizedPath.startsWith("/properties/"))) {
    const slug = normalizedPath.replace(/^\/(project|properties)\//, "");
    const lowerSlug = slug.toLowerCase();
    inferredItem =
      PROPERTY_DETAILS[slug]?.name ||
      PROPERTY_DETAILS[lowerSlug]?.name ||
      LISTING_ITEM_NAMES[lowerSlug];
  }

  const intro = options?.message
    ? options.message
    : inferredItem
      ? `Hi, I'm interested in ${inferredItem} at Bahria Town Dubai (Waada).`
      : "Hi, I'm interested in Bahria Town Dubai (Waada). Please share more details.";

  const fullText = `${intro}\nPage: ${liveUrl}`;
  return `https://wa.me/${CONTACT_WHATSAPP_NUMBER}?text=${encodeURIComponent(fullText)}`;
}
