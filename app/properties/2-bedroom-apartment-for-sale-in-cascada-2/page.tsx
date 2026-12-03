import PropertyListingClient, {
  type PropertyListingConfig,
} from "../../components/PropertyListingClient";
import {
  CASCADA_2_AMENITIES,
  CASCADA_2_NEARBY_PLACES,
  buildCascada2Faqs,
  buildCascada2Gallery,
} from "../../lib/cascadaListingData";

const TWO_BED_CASCADA_2_CONFIG: PropertyListingConfig = {
  breadcrumbLabel: "2BR Apartment in Cascada 2",
  h1: "2 Bedroom Apartment for Sale in Cascada 2 at Waada, Dubai South",
  subtitle: "Waada, Dubai South · Handover March 2029 · Payment plan 10/60/30 post-handover over 24 months",
  priceText: "Ask For Price",
  priceSubline: "2 Bedrooms · Size Shared on request · Off-Plan | Initial Sale · Category: Floor layout",
  heroAlt: "2 Bedroom Apartment for Sale in Cascada 2 at Waada, Dubai South",
  gallery: buildCascada2Gallery("2 Bedroom Apartment", "/images/orig-cascada-living.jpg"),
  details: [
    { icon: "type", label: "Property Type", value: "Apartment" },
    { icon: "beds", label: "Bedrooms", value: "2" },
    { icon: "size", label: "Size", value: "Shared on request" },
    { icon: "category", label: "Category", value: "Floor layout" },
    { icon: "handover", label: "Hand Over", value: "March 2029" },
    { icon: "location", label: "Location", value: "Cascada 2 at Waada · Dubai South" },
  ],
  descEyebrow: "Cascada 2 at Waada · Dubai South",
  descHeading: "2 Bedroom Apartment for Sale in Cascada 2 at Waada, Dubai South",
  descParagraphs: [
    "2 Bedroom Apartment for Sale in Cascada 2 at Waada, Dubai South is a 2 bedroom apartment in Cascada 2 at Waada, the second phase of the Cascada apartment development in Waada, Dubai South, by BT Properties. Handover is planned for March 2029, with only 10% down payment on booking. The floor plan card shows Ask For Price, because prices for Cascada 2 are released by phase, and it shows the size as Shared on request, so no size range is stated for this type. The project offers contemporary floor plans with premium fixtures.",
    "The layout gives you more space and more privacy: spacious living areas, en-suite bedrooms and modern finishes. The second bedroom can be used for a child, for guests or for work, and the living area stays open for dining and relaxing. These homes are made for couples and small families who need a second bedroom every day. Because the exact size is shared on request, please ask the sales team for the size and the detailed floor plan of the exact unit and layout you select before you decide.",
  ],
  descExpandedParagraphs: [
    "Outside the apartment, residents can use a swimming pool and an infinity pool, a kids' pool and a kids' play area, and a gymnasium and fitness center. There is also a spa and sauna, a yoga court, a sports court, jogging and cycling trails, and a landscaped garden and parks. The phase offers a multi-purpose lounge and club house, a supermarket and retail outlets, restaurants and dining outlets, and a health care center, with indoor parking and 24/7 security and power backup. Cascada 2 sits inside the Waada master community, near its commercial and park spine.",
    "Cascada 2 is in Dubai South, the large master-planned city built around Al Maktoum International Airport and the former Expo 2020 site, between Dubai and Abu Dhabi. Al Maktoum International Airport is around 10 minutes away, Expo City Dubai is around 15 minutes away, Dubai Marina is around 25 minutes away, Palm Jumeirah is around 30 minutes away and Downtown Dubai is around 35 minutes away. These are driving times in normal traffic. The phase also connects directly to Emirates Road and Sheikh Mohammed bin Zayed Road for fast travel across Dubai.",
    "The payment plan is 10% on booking, 60% during construction and 30% post-handover over 24 months, with a 4% government fee payable separately. This is a post-handover plan: the last 30% is paid over 24 months after handover, unlike Cascada Phase 1, where it is due on handover. Cascada 2 is freehold, so local and international buyers can own their unit outright. Please confirm the exact price, the exact size, the payment schedule and the handover date for your selected unit in writing with the BT Properties sales team before you pay anything.",
  ],
  amenities: CASCADA_2_AMENITIES,
  amenitiesIntro: "Residents have access to the full amenity set of Cascada 2 at Waada:",
  nearbyPlaces: CASCADA_2_NEARBY_PLACES,
  faqIntro:
    "Find answers to key questions regarding the Cascada 2 2-bedroom apartment specifications, shared-on-request sizing, phase pricing, and post-handover payment milestones.",
  faqs: buildCascada2Faqs({
    faq3: {
      q: "3. What is the size of the 2-bedroom apartment in Cascada 2?",
      a: "The floor plan card shows the 2-bedroom size as Shared on request, so no size range is stated for this type. Ask the sales team for the size of the exact unit and layout you select, with spacious living areas, en-suite bedrooms and modern finishes.",
    },
    faq6: {
      q: "6. What is the price of a 2-bedroom apartment in Cascada 2 at Waada?",
      a: "The floor plan card shows Ask For Price. Prices for Cascada 2 are released by phase, so send an enquiry and the sales team will share the current phase price list for this apartment type. Confirm the exact price for your unit in writing before booking.",
    },
  }),
  leadFormSubtitle:
    "Leave a request and a broker will contact you today. Use the same form to request the current phase price and the size of your exact 2-bedroom unit and the detailed floor plan for its layout.",
  alertPropertyType: "Apartment",
  alertKeyRequirement: "2 Bedroom Apartment in Cascada 2 Listing Alerts",
  alertFormName: "2 Bedroom in Cascada 2 Alerts Modal",
  faqBgImg: "/images/orig-cascada-fountain.jpg",
  faqBgAlt: "Cascada 2 at Waada FAQs background",
};

export default function TwoBedroomApartmentCascada2Page() {
  return <PropertyListingClient config={TWO_BED_CASCADA_2_CONFIG} />;
}

