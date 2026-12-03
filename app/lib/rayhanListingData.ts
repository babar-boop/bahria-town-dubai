import type { PropertyListingConfig } from "../components/PropertyListingClient";

export const RAYHAN_AMENITIES: NonNullable<PropertyListingConfig["amenities"]> = [
  { name: "Fully equipped gym", icon: "fitness" },
  { name: "Swimming pool", icon: "pool" },
  { name: "Safe children's play areas", icon: "play" },
  { name: "Pedestrian, cycling and jogging networks", icon: "cycling" },
  { name: "Forest-inspired trails", icon: "trails" },
  { name: "Landscaped open green spaces", icon: "gardens" },
  { name: "School and nursery within the wider Waada community", icon: "school" },
  { name: "Community cultural center within the wider Waada community", icon: "cultural" },
];

export const RAYHAN_NEARBY_PLACES: NonNullable<PropertyListingConfig["nearbyPlaces"]> = {
  intro:
    "Rayhan 1 at Waada is in Dubai South. These key places are easy to reach by car. Times are driving times in normal traffic:",
  items: [
    { place: "Al Maktoum International Airport", time: "around 10 minutes" },
    { place: "Expo City Dubai", time: "around 15 minutes" },
    { place: "Dubai Marina", time: "around 25 minutes" },
    { place: "Palm Jumeirah", time: "around 30 minutes" },
    { place: "Downtown Dubai", time: "around 35 minutes" },
  ],
};

const RAYHAN_IMAGES: { img: string; altSuffix: string }[] = [
  { img: "/BT/rayhan/original (5).webp", altSuffix: "Townhouse Front Facade — Rayhan 1 at Waada" },
  { img: "/BT/rayhan/original (6).webp", altSuffix: "Cluster Exterior & Streetscape — Rayhan 1 at Waada" },
  { img: "/BT/rayhan/original (3).webp", altSuffix: "Living & Dining Space — Rayhan 1 at Waada" },
  { img: "/BT/rayhan/original (4).webp", altSuffix: "Master Bedroom & Terrace — Rayhan 1 at Waada" },
  { img: "/BT/rayhan/original (1).webp", altSuffix: "Sunlit Fitted Kitchen — Rayhan 1 at Waada" },
  { img: "/BT/rayhan/original (7).webp", altSuffix: "Landscaped Green Trails — Rayhan 1 at Waada" },
];

/** Returns Rayhan 1 gallery images ordered with the selected lead image first. */
export function buildRayhanGallery(unitLabel: string, leadImg: string): { img: string; alt: string }[] {
  const ordered = [
    ...RAYHAN_IMAGES.filter((item) => item.img === leadImg),
    ...RAYHAN_IMAGES.filter((item) => item.img !== leadImg),
  ];
  return ordered.map((item) => ({
    img: item.img,
    alt: `${unitLabel} ${item.altSuffix}`,
  }));
}

/** Builds the 10 FAQs for a Rayhan 1 townhouse listing page. */
export function buildRayhanFaqs(unitFaqs: {
  faq3: { q: string; a: string };
  faq6: { q: string; a: string };
}): { q: string; a: string }[] {
  return [
    {
      q: "1. What is Rayhan 1 at Waada?",
      a: "Rayhan 1 at Waada is an off-plan townhouse project in Waada, Dubai South, by BT Properties, offering 3-bedroom and 4-bedroom townhouses in a family-focused cluster within the Waada master community.",
    },
    {
      q: "2. Where is Rayhan 1 at Waada located?",
      a: "In Waada, Dubai South, inside the Waada master community, close to Al Maktoum International Airport and Expo City Dubai.",
    },
    unitFaqs.faq3,
    {
      q: "4. When is the handover date for Rayhan 1 at Waada?",
      a: "Handover is planned for Q4 2028. In the Dubai Land Department register, planned completion is 31 October 2028.",
    },
    {
      q: "5. What is the payment plan for Rayhan 1 at Waada?",
      a: "10% on booking, 60% during construction and 30% on handover. A 4% government fee applies separately. Confirm the exact schedule in writing with BT Properties.",
    },
    unitFaqs.faq6,
    {
      q: "7. What types of townhouses are available at Rayhan 1 at Waada?",
      a: "3-bedroom and 4-bedroom townhouses, 730 in total: 506 three-bedroom townhouses and 224 four-bedroom townhouses, sized from 2,731 to 2,943 sq ft across the project.",
    },
    {
      q: "8. What amenities are available in Rayhan 1 at Waada?",
      a: "Fully equipped gym, swimming pool, safe children's play areas, pedestrian, cycling and jogging networks, forest-inspired trails, landscaped open green spaces, and a school and nursery and a community cultural center within the wider Waada community.",
    },
    {
      q: "9. Who is the developer of Rayhan 1 at Waada?",
      a: "Rayhan 1 is by BT Properties. The project is registered with the Dubai Land Department as project number 3730.",
    },
    {
      q: "10. How far is Rayhan 1 at Waada from key locations?",
      a: "Al Maktoum International Airport around 10 minutes, Expo City Dubai around 15 minutes, Dubai Marina around 25 minutes, Palm Jumeirah around 30 minutes, and Downtown Dubai around 35 minutes.",
    },
  ];
}

