import { PROPERTY_DETAILS } from "../data";

export const SITE_LIVE_ORIGIN = "https://bahria-town-dubai.vercel.app";
export const CONTACT_PHONE_DISPLAY = "+971 52 447 4422";
export const CONTACT_PHONE_LOCAL = "52 447 4422";
export const CONTACT_PHONE_TEL = "tel:+971524474422";
export const CONTACT_WHATSAPP_NUMBER = "971524474422";

/**
 * Always builds the live production URL (https://bahria-town-dubai.vercel.app<path>),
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
    inferredItem = PROPERTY_DETAILS[slug]?.name;
  }

  const intro = options?.message
    ? options.message
    : inferredItem
      ? `Hi, I'm interested in ${inferredItem} at Bahria Town Dubai (Waada).`
      : "Hi, I'm interested in Bahria Town Dubai (Waada). Please share more details.";

  const fullText = `${intro}\nPage: ${liveUrl}`;
  return `https://wa.me/${CONTACT_WHATSAPP_NUMBER}?text=${encodeURIComponent(fullText)}`;
}
