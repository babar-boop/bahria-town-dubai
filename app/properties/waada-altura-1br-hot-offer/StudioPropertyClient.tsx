"use client";

import PropertyListingClient, {
  type PropertyListingConfig,
} from "../../components/PropertyListingClient";

const GALLERY_IMAGES = [
  { img: "/BT/Altura/original (2).webp", alt: "Studio Apartment Living Area — Altura at Waada" },
  { img: "/BT/Altura/original (4).webp", alt: "Modern Kitchen & Dining Space — Altura at Waada" },
  { img: "/BT/Altura/original (5).webp", alt: "Bedroom Suite & Wardrobes — Altura at Waada" },
  { img: "/BT/Altura/original (6).webp", alt: "Luxury Bathroom & Finishes — Altura at Waada" },
  { img: "/BT/Altura/original (7).webp", alt: "Balcony & Scenic Community Views — Altura at Waada" },
  { img: "/BT/Altura/original (8).webp", alt: "Altura Residential Towers Exterior — Altura at Waada" },
];

const SECOND_GALLERY_IMAGES = [
  { img: "/BT/Altura/original.webp", alt: "1BR Apartment Exterior & Pool Deck — Altura at Waada" },
  { img: "/BT/Altura/original (1).webp", alt: "1BR Apartment Tower View — Altura at Waada" },
  { img: "/BT/Altura/original (3).webp", alt: "1BR Apartment Living & Dining — Altura at Waada" },
  { img: "/BT/Altura/original (9).webp", alt: "1BR Apartment Interior Finishes — Altura at Waada" },
  { img: "/BT/Altura/original (10).webp", alt: "1BR Apartment Amenities — Altura at Waada" },
  { img: "/BT/Altura/original (11).webp", alt: "1BR Apartment Master Bedroom — Altura at Waada" },
];

const STUDIO_FAQS = [
  {
    q: "1. What is the starting price for this studio apartment in Altura?",
    a: "The studio apartment in Altura at Waada, Dubai South is priced at AED 460,000 for a 421 sq ft unit on a prime floor with scenic views.",
  },
  {
    q: "2. What is the payment plan for off-plan studio apartments?",
    a: "This property features an official 70/30 developer payment plan: 10% down payment on booking, 60% spread across construction milestones, and 30% on handover.",
  },
  {
    q: "3. When is the expected handover date for Altura at Waada?",
    a: "The anticipated completion and key handover date for Altura residential towers is Q1 2029.",
  },
  {
    q: "4. Can foreign nationals and expats purchase this property?",
    a: "Yes, Waada in Dubai South (Dubai World Central) is a designated freehold development where foreign buyers and non-residents enjoy 100% freehold ownership.",
  },
  {
    q: "5. What building amenities and facilities are included?",
    a: "Residents have full access to an infinity pool, state-of-the-art gym, outdoor yoga studio, rooftop panoramic terrace, children's play area, BBQ zones, smart parking, and 24/7 concierge security.",
  },
];

const SECOND_FAQS = [
  {
    q: "1. What is Altura at Waada?",
    a: "Altura at Waada is a 35-storey off-plan apartment tower in Waada, Dubai South, offering Studio to 2-bedroom apartments.",
  },
  {
    q: "2. Where is Altura at Waada located?",
    a: "It is located in Waada by Bahria Town, Dubai South (Dubai World Central), near Al Maktoum International Airport.",
  },
  {
    q: "3. What is the size of the 1-bedroom apartment in Altura?",
    a: "The 1-bedroom apartment is 744-757 sq.ft. with 1 bathroom.",
  },
  {
    q: "4. When is the handover date for Altura at Waada?",
    a: "The handover is in April 2029, in Q2 2029, with expected completion on 12 April 2029.",
  },
  {
    q: "5. What is the payment plan for Altura at Waada?",
    a: "The payment plan is 10% down payment at sales launch, 60% during construction, and 30% on handover, with a 4% government fee separately.",
  },
  {
    q: "6. What is the price of a 1-bedroom apartment in Altura at Waada?",
    a: "Altura prices start from AED 460,000, with a price range of AED 460,000 to AED 1,244,000 for Studio to 2-bedroom apartments. No separate 1-bedroom starting price is listed on PropertyFinder, so confirm the 1-bedroom price in writing.",
  },
  {
    q: "7. Is the 1-bedroom apartment furnished or unfurnished?",
    a: "This 1-bedroom apartment is unfurnished, so buyers can choose their own finishes and furniture.",
  },
  {
    q: "8. What amenities are available in Altura at Waada?",
    a: "Residents have access to an adult infinity pool and Jacuzzi, a children's pool and play zone, a rooftop terrace, a fitness centre, an outdoor gym and yoga studio, landscaped gardens and walking trails, a games court, a residents' lounge and BBQ areas, a children's play zone, concierge and 24/7 security, smart parking, high-speed elevators, and podium-level retail.",
  },
  {
    q: "9. Is Altura at Waada freehold, and who is the developer?",
    a: "Yes, it is a freehold apartment. The developer is listed as BT Holdings on PropertyFinder, also known as BT Properties.",
  },
  {
    q: "10. How far is Altura at Waada from key locations?",
    a: "Al Maktoum International Airport is around 10 minutes away, the Expo 2020 site around 15 minutes, Dubai Marina around 25 minutes, Palm Jumeirah around 30 minutes, and Downtown Dubai around 35 minutes away.",
  },
];

const STUDIO_CONFIG: PropertyListingConfig = {
  breadcrumbLabel: "Studio for Sale",
  h1: "Studio Apartment | Altura",
  subtitle: "Waada, Dubai South · Handover Q1 2029 · Payment Plan 70/30",
  priceText: "AED 460,000",
  priceSubline: "Studio · 421 sq ft · Off-Plan | Initial Sale",
  heroAlt: "Studio Apartment for Sale in Altura — Waada, Dubai South",
  gallery: GALLERY_IMAGES,
  details: [
    { icon: "clock", label: "Listed", value: "6 days ago" },
    { icon: "type", label: "Property Type", value: "Studio Apartment" },
    { icon: "beds", label: "Bedrooms", value: "Studio" },
    { icon: "bath", label: "Bathrooms", value: "1 Bath" },
    { icon: "size", label: "Size", value: "421 ft²" },
    { icon: "sqftPrice", label: "Price per ft²", sublabel: "Unit size", value: "AED 1,092/ft²" },
    { icon: "furnishing", label: "Furnishing", value: "Unfurnished" },
    { icon: "handover", label: "Available from", value: "Q1 2029 (18 Nov 2026)" },
  ],
  descEyebrow: "Villa for sale in Kabbali Hills, Al Helio 2",
  descHeading: "Direct from the owner – special price, including",
  descAvailabilityLabel: "Available from 18 Nov 2026",
  descLead: "Direct from the owner – special price, including registration fees.",
  descParagraphs: [
    "This gated community provides 24/7 security and controlled access points, ensuring a secure environment for all residents. Within this setting, this 3,600 sqft villa offers four bedrooms and six bathrooms across three floors. The layout is practical, with clear sightlines from the main living areas to the private garden, which serves as a central feature of the home.",
    "The interior remains unfurnished, allowing for complete control over the final finishes and furniture placement. The ground floor includes a kitchen, a study, and a dedicated maid’s room with an attached bathroom. Upstairs, the bedrooms feature built-in wardrobes and a walk-in closet.",
  ],
  descExpandedParagraphs: [
    "The master bedroom includes a private balcony overlooking the landscaped grounds, while large double-glazed windows throughout ensure natural sunlight and energy efficiency. Each bathroom is fitted with contemporary fixtures and high-end ceramics.",
    "Outside, the private garden space accommodates open-air entertainment, family gatherings, or custom landscaping. Covered private parking spaces are provided directly adjacent to the entrance, with direct access to internal community walking paths, children’s play areas, and community sports facilities.",
    "The development is strategically positioned near major transportation links, connecting residents quickly to essential retail destinations, international schools, healthcare facilities, and business hubs. Whether for long-term family living or high-return rental investment, this property provides exceptional quality and flexible ownership terms.",
  ],
  faqIntro:
    "Find answers to key questions regarding studio apartment specifications, payment milestones, ownership eligibility, and handover timelines.",
  faqs: STUDIO_FAQS,
  alertPropertyType: "Apartment",
  alertKeyRequirement: "Studio for Sale Listing Alerts",
  alertFormName: "Studio for Sale Alerts Modal",
};

const ONE_BR_HOT_OFFER_CONFIG: PropertyListingConfig = {
  breadcrumbLabel: "1BR Apartment for Sale",
  h1: (
    <>
      HOT OFFER | WAADA – ALTURA
      <br />
      1BR Apartment for Sale in Dubai South
    </>
  ),
  subtitle:
    "Waada, Dubai South · Handover Q2 2029 · Flexible payment plans: 70/30 — 2-year post-handover & payment plan 50/50 — 50% on handover",
  priceText: "AED 1,050,000",
  priceSubline: "1 Bedroom · 750 sq.ft. · Off-Plan | Initial Sale",
  heroAlt: "Studio Apartment for Sale in Altura — Waada, Dubai South",
  gallery: SECOND_GALLERY_IMAGES,
  details: [
    { icon: "type", label: "Property Type", value: "Apartment" },
    { icon: "beds", label: "Bedrooms", value: "1" },
    { icon: "bath", label: "Bathrooms", value: "1 Bath" },
    { icon: "size", label: "Size", value: "750 sq.ft." },
    { icon: "furnishing", label: "Furnishing", value: "Unfurnished" },
    { icon: "handover", label: "Hand Over", value: "Q2 2029" },
  ],
  descEyebrow: "Altura at Waada · Dubai South",
  descHeading: "HOT OFFER | WAADA – ALTURA | 1BR Apartment for Sale in Dubai South",
  descParagraphs: [
    "HOT OFFER | WAADA – ALTURA | 1BR Apartment for Sale in Dubai South is a 1 bedroom and 1 bathroom apartment of 744-757 sq.ft. in Altura at Waada, a 35-storey tower in Waada, Dubai South, available from April 2029 in Q2 2029 with only 10% down payment. The community provides concierge service and 24/7 security, along with smart parking, ensuring a secure and comfortable environment for all residents.",
    "The interior remains unfurnished, allowing for complete control over the final finishes and furniture placement. The layout is practical, with a comfortable living area and a private bedroom, making it ideal for a single professional, a couple, or a small family looking for a modern home in a master-planned community.",
  ],
  descExpandedParagraphs: [
    "Outside the apartment, residents have access to an adult infinity pool and Jacuzzi, a children’s pool and play zone, a rooftop terrace, a fitness centre, an outdoor gym and yoga studio, landscaped gardens and walking trails, a games court, a residents’ lounge and BBQ areas, high-speed elevators, and podium-level retail. The wider Waada community also offers an international school, nursery and kindergartens, a hospital, a community mosque, retail centres, a 5-star hotel, a cultural centre, parks and linear parks, walking and cycling paths, sports courts, and over 150,000 sq.m. of green space.",
    "The development is strategically positioned near major transportation links, connecting residents to Al Maktoum International Airport in around 10 minutes and the Expo 2020 site in around 15 minutes, with Dubai Marina around 25 minutes away and Downtown Dubai around 35 minutes away, while essential retail destinations, international schools, healthcare facilities, and business hubs are easily reachable. The payment plan is 10% down payment at sales launch, 60% during construction, and 30% on handover, with a 4% government fee separately, making this property suitable for long-term family living or high-return rental investment with flexible ownership terms.",
  ],
  faqIntro:
    "Find answers to key questions regarding studio apartment specifications, payment milestones, ownership eligibility, and handover timelines.",
  faqs: SECOND_FAQS,
  alertPropertyType: "Apartment",
  alertKeyRequirement: "Studio for Sale Listing Alerts",
  alertFormName: "Studio for Sale Alerts Modal",
};

export default function StudioPropertyClient({
  hideListedAndPricePerSqFt = false,
}: {
  hideListedAndPricePerSqFt?: boolean;
}) {
  return (
    <PropertyListingClient
      config={hideListedAndPricePerSqFt ? ONE_BR_HOT_OFFER_CONFIG : STUDIO_CONFIG}
    />
  );
}
