import type { PropertyListingConfig } from "../components/PropertyListingClient";

export const RAIHA_AMENITIES: NonNullable<PropertyListingConfig["amenities"]> = [
  { name: "Gym and fitness area", icon: "fitness" },
  { name: "Basketball court", icon: "basketball" },
  { name: "Football pitch", icon: "football" },
  { name: "Jogging track", icon: "trails" },
  { name: "Cycling track", icon: "cycling" },
  { name: "Children's pool", icon: "water-play" },
  { name: "BBQ area", icon: "bbq" },
  { name: "Entertainment room", icon: "lounge" },
  { name: "Business center", icon: "business" },
  { name: "Healthcare center", icon: "hospital" },
  { name: "Mosque and school within the wider Waada community", icon: "mosque" },
];

export const RAIHA_NEARBY_PLACES: NonNullable<PropertyListingConfig["nearbyPlaces"]> = {
  intro:
    "Raiha Villas at Waada is in Dubai South. These key places are easy to reach by car. Times are driving times in normal traffic:",
  items: [
    { place: "Waada Retail Centre", time: "within the community" },
    { place: "Waada Central Park", time: "within the community" },
    { place: "School and Hospital", time: "within the community" },
    { place: "Al Maktoum International Airport", time: "around 10 minutes" },
    { place: "Expo City Dubai", time: "around 15 minutes" },
    { place: "Dubai Marina", time: "around 25 minutes" },
    { place: "Downtown Dubai", time: "around 35 minutes" },
  ],
};

const RAIHA_IMAGES: { img: string; altSuffix: string }[] = [
  { img: "/BT/raiha villas/original (2).webp", altSuffix: "Overlooking Landscaped Gardens — Raiha Villas at Waada" },
  { img: "/BT/raiha villas/original (9).webp", altSuffix: "Exterior Architecture & Courtyard — Raiha Villas at Waada" },
  { img: "/BT/raiha villas/original.webp", altSuffix: "Double-Height Living & Dining Room — Raiha Villas at Waada" },
  { img: "/BT/raiha villas/original (3).webp", altSuffix: "Master Bedroom with Terrace — Raiha Villas at Waada" },
  { img: "/BT/raiha villas/original (6).webp", altSuffix: "Contemporary Bedroom Suite — Raiha Villas at Waada" },
  { img: "/BT/raiha villas/original (8).webp", altSuffix: "Private Garden & Terrace Lounge — Raiha Villas at Waada" },
];

/** Returns Raiha Villas gallery images ordered with the selected lead image first. */
export function buildRaihaGallery(unitLabel: string, leadImg: string): { img: string; alt: string }[] {
  const ordered = [
    ...RAIHA_IMAGES.filter((item) => item.img === leadImg),
    ...RAIHA_IMAGES.filter((item) => item.img !== leadImg),
  ];
  return ordered.map((item) => ({
    img: item.img,
    alt: `${unitLabel} ${item.altSuffix}`,
  }));
}

/** Builds the 10 FAQs for a Raiha Villas listing page. */
export function buildRaihaFaqs(unitFaqs: {
  faq3: { q: string; a: string };
  faq6: { q: string; a: string };
}): { q: string; a: string }[] {
  return [
    {
      q: "1. What is Raiha Villas at Waada?",
      a: "Raiha Villas at Waada is an off-plan villa-only enclave in Waada, Dubai South, by BT Properties, offering 4-bedroom and 6-bedroom villas in a family-focused cluster within the Waada master community.",
    },
    {
      q: "2. Where is Raiha Villas at Waada located?",
      a: "In Waada, Dubai South, inside the Waada master community, close to Waada Retail Centre, Waada Central Park, and a school and hospital within the community.",
    },
    unitFaqs.faq3,
    {
      q: "4. When is the handover date for Raiha Villas at Waada?",
      a: "Handover is planned for Q4 2028. Confirm the exact milestone and completion dates in writing with BT Properties at booking.",
    },
    {
      q: "5. What is the payment plan for Raiha Villas at Waada?",
      a: "10% on booking, 60% during construction and 30% on handover. A 4% government fee applies separately. Confirm the exact schedule in writing with BT Properties.",
    },
    unitFaqs.faq6,
    {
      q: "7. What types of villas are available at Raiha Villas at Waada?",
      a: "4-bedroom and 6-bedroom villas, sized from 3,638 to 5,053 sq ft across the project: 4-bedroom semi-detached villas and 6-bedroom standalone villas.",
    },
    {
      q: "8. What amenities are available in Raiha Villas at Waada?",
      a: "Gym and fitness area, basketball court, football pitch, jogging and cycling tracks, children's pool, BBQ area, entertainment room, business center and healthcare center, with a mosque and school within the wider Waada community.",
    },
    {
      q: "9. Who is the developer of Raiha Villas at Waada?",
      a: "Raiha Villas is by BT Properties. It is a freehold villa project in Waada, Dubai South.",
    },
    {
      q: "10. How far is Raiha Villas at Waada from key locations?",
      a: "Al Maktoum International Airport around 10 minutes, Expo City Dubai around 15 minutes, Dubai Marina around 25 minutes, and Downtown Dubai around 35 minutes. Waada Retail Centre, Waada Central Park, and a school and hospital are within the community.",
    },
  ];
}

