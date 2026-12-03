import PropertyListingClient, {
  type PropertyListingConfig,
} from "../../components/PropertyListingClient";
import {
  CASCADA_2_AMENITIES,
  CASCADA_2_NEARBY_PLACES,
  buildCascada2Faqs,
  buildCascada2Gallery,
} from "../../lib/cascadaListingData";

const THREE_BED_CASCADA_2_CONFIG: PropertyListingConfig = {
  breadcrumbLabel: "3BR Apartment in Cascada 2",
  h1: "3 Bedroom Apartment for Sale in Cascada 2 at Waada, Dubai South",
  subtitle: "Waada, Dubai South · Handover March 2029 · Payment plan 10/60/30 post-handover over 24 months",
  priceText: "Ask For Price",
  priceSubline: "3 Bedrooms · Up to 2,812 sq ft · Off-Plan | Initial Sale · Category: Floor layout",
  heroAlt: "3 Bedroom Apartment for Sale in Cascada 2 at Waada, Dubai South",
  gallery: buildCascada2Gallery("3 Bedroom Apartment", "/images/orig-cascada-exterior-1.jpg"),
  details: [
    { icon: "type", label: "Property Type", value: "Apartment" },
    { icon: "beds", label: "Bedrooms", value: "3" },
    { icon: "size", label: "Size", value: "Up to 2,812 sq ft" },
    { icon: "category", label: "Category", value: "Floor layout" },
    { icon: "handover", label: "Hand Over", value: "March 2029" },
    { icon: "location", label: "Location", value: "Cascada 2 at Waada · Dubai South" },
  ],
  descEyebrow: "Cascada 2 at Waada · Dubai South",
  descHeading: "3 Bedroom Apartment for Sale in Cascada 2 at Waada, Dubai South",
  descParagraphs: [
    "3 Bedroom Apartment for Sale in Cascada 2 at Waada, Dubai South is a 3 bedroom apartment, sized up to 2,812 sq ft, in Cascada 2 at Waada, the second phase of the Cascada apartment development in Waada, Dubai South, by BT Properties. Handover is planned for March 2029, with only 10% down payment on booking. The floor plan card shows Ask For Price, because prices for Cascada 2 are released by phase. These are the largest homes in Cascada 2, with contemporary floor plans and premium fixtures.",
    "The layout is made for family life: expansive family living rooms, a maid's quarters in select layouts and wide terraces. There is a bedroom for parents, bedrooms for children or guests, and open living space for dining and relaxing together. This 3-bedroom apartment suits a growing family, a larger family that needs three bedrooms every day, or a buyer who wants the biggest apartment option in Cascada 2. Please request the detailed floor plan for your exact layout before you decide.",
  ],
  descExpandedParagraphs: [
    "Outside the apartment, residents can use a swimming pool and an infinity pool, a kids' pool and a kids' play area, and a gymnasium and fitness center. There is also a spa and sauna, a yoga court, a sports court, jogging and cycling trails, and a landscaped garden and parks. The phase offers a multi-purpose lounge and club house, a supermarket and retail outlets, restaurants and dining outlets, and a health care center, with indoor parking and 24/7 security and power backup. Cascada 2 sits inside the Waada master community, near its commercial and park spine.",
    "Cascada 2 is in Dubai South, the large master-planned city built around Al Maktoum International Airport and the former Expo 2020 site, between Dubai and Abu Dhabi. Al Maktoum International Airport is around 10 minutes away, Expo City Dubai is around 15 minutes away, Dubai Marina is around 25 minutes away, Palm Jumeirah is around 30 minutes away and Downtown Dubai is around 35 minutes away. These are driving times in normal traffic. The phase also connects directly to Emirates Road and Sheikh Mohammed bin Zayed Road for fast travel across Dubai.",
    "The payment plan is 10% on booking, 60% during construction and 30% post-handover over 24 months, with a 4% government fee payable separately. This is a post-handover plan: the last 30% is paid over 24 months after handover, unlike Cascada Phase 1, where it is due on handover. The 3-bedroom size goes up to 2,812 sq ft, as shown on the floor plan card. Cascada 2 is freehold, so local and international buyers can own their unit outright. Please confirm the exact price, size, payment schedule and handover date for your selected unit in writing with the BT Properties sales team before you pay anything.",
  ],
  amenities: CASCADA_2_AMENITIES,
  amenitiesIntro: "Residents have access to the full amenity set of Cascada 2 at Waada:",
  nearbyPlaces: CASCADA_2_NEARBY_PLACES,
  faqIntro:
    "Find answers to key questions regarding the Cascada 2 3-bedroom apartment specifications, phase-released pricing, post-handover payment milestones, and handover timelines.",
  faqs: buildCascada2Faqs({
    faq3: {
      q: "3. What is the size of the 3-bedroom apartment in Cascada 2?",
      a: "3-bedroom apartments at Cascada 2 go up to 2,812 sq ft, with expansive family living rooms, a maid's quarters in select layouts and wide terraces. These are the largest homes in the project.",
    },
    faq6: {
      q: "6. What is the price of a 3-bedroom apartment in Cascada 2 at Waada?",
      a: "The floor plan card shows Ask For Price. Prices for Cascada 2 are released by phase, so send an enquiry and the sales team will share the current phase price list for this apartment type. Confirm the exact price for your unit in writing before booking.",
    },
  }),
  leadFormSubtitle:
    "Leave a request and a broker will contact you today. Use the same form to request the current phase price for your exact 3-bedroom unit and the detailed floor plan for its layout.",
  alertPropertyType: "Apartment",
  alertKeyRequirement: "3 Bedroom Apartment in Cascada 2 Listing Alerts",
  alertFormName: "3 Bedroom in Cascada 2 Alerts Modal",
  faqBgImg: "/images/orig-cascada-fountain.jpg",
  faqBgAlt: "Cascada 2 at Waada FAQs background",
};

export default function ThreeBedroomApartmentCascada2Page() {
  return <PropertyListingClient config={THREE_BED_CASCADA_2_CONFIG} />;
}

