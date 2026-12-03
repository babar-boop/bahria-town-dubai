import PropertyListingClient, {
  type PropertyListingConfig,
} from "../../components/PropertyListingClient";
import {
  CASCADA_AMENITIES,
  CASCADA_NEARBY_PLACES,
  buildCascadaFaqs,
  buildCascadaGallery,
} from "../../lib/cascadaListingData";

const THREE_BED_CASCADA_CONFIG: PropertyListingConfig = {
  breadcrumbLabel: "3BR Apartment in Cascada",
  h1: "3 Bedroom Apartment for Sale in Cascada at Waada, Dubai South",
  subtitle: "Waada, Dubai South · Handover Q4 2028 · Payment plan 10/60/30 on handover",
  priceText: "Ask For Price",
  priceSubline: "3 Bedrooms · 1,534-2,812 sq ft · Off-Plan | Initial Sale · Category: Floor layout",
  heroAlt: "3 Bedroom Apartment for Sale in Cascada at Waada, Dubai South",
  gallery: buildCascadaGallery("3 Bedroom Apartment", "/BT/Cascada/original (13).webp"),
  details: [
    { icon: "type", label: "Property Type", value: "Apartment" },
    { icon: "beds", label: "Bedrooms", value: "3" },
    { icon: "size", label: "Size", value: "1,534-2,812 sq ft" },
    { icon: "category", label: "Category", value: "Floor layout" },
    { icon: "handover", label: "Hand Over", value: "Q4 2028" },
    { icon: "location", label: "Location", value: "Cascada at Waada · Dubai South" },
  ],
  descEyebrow: "Cascada at Waada · Dubai South",
  descHeading: "3 Bedroom Apartment for Sale in Cascada at Waada, Dubai South",
  descParagraphs: [
    "3 Bedroom Apartment for Sale in Cascada at Waada, Dubai South is a 3 bedroom apartment, sized from 1,534 to 2,812 sq ft, in Cascada at Waada, a 16-floor mid-rise off-plan tower in Waada, Dubai South, by BT Properties. Handover is planned for Q4 2028, with only 10% down payment on booking. The floor plan card shows Ask For Price, and prices for this type start from AED 2,108,000 on the project page. These are the largest homes in Cascada, in a tower with a cascading design, floor-to-ceiling windows and smart home technology.",
    "The layout is made for family life: three bedrooms, a large living area and room to live, not just to sleep. There is a bedroom for parents, bedrooms for children or guests, and open living space for dining and relaxing together. The size range is wide, from 1,534 to 2,812 sq ft, so the exact layout matters a lot for this type. This 3-bedroom apartment suits a growing family, a larger family that needs three bedrooms every day, or a buyer who wants the biggest apartment option in Cascada. Please request the detailed floor plan for your exact layout before you decide.",
  ],
  descExpandedParagraphs: [
    "Outside the apartment, residents can use a leisure pool and a kids' pool, an outdoor lounge and cabanas, and landscaped walkways and recreational lawns. There is also a state-of-the-art fitness center, yoga and meditation areas, children's play zones, a multi-purpose community room, and BBQ and picnic areas. The tower offers 24/7 security and concierge services, smart parking, and retail outlets and community cafes. Cascada sits inside the Waada master community, planned with green space and daily services close to home, so families get a calm, suburban feel with easy city access.",
    "Cascada is in Dubai South, the large master-planned city built around Al Maktoum International Airport and the former Expo 2020 site, between Dubai and Abu Dhabi. Al Maktoum International Airport is around 10 minutes away, Dubai Marina is around 25 minutes away, Palm Jumeirah is around 30 minutes away, Downtown Dubai is around 35 minutes away and Dubai International Airport is around 45 minutes away. These are driving times in normal traffic.",
    "The payment plan is 10% on booking, 60% during construction and 30% on handover, with a 4% government fee payable separately. This is not a post-handover plan: the last 30% is due on handover in Q4 2028. The 3-bedroom sizes run from 1,534 to 2,812 sq ft, so please check the size of the exact unit and layout you select. Cascada is freehold, so local and international buyers can own their unit outright. Please confirm the exact price, size and payment schedule in writing with the BT Properties sales team before you pay anything.",
  ],
  amenities: CASCADA_AMENITIES,
  amenitiesIntro: "Residents have access to the full amenity set of Cascada at Waada:",
  nearbyPlaces: CASCADA_NEARBY_PLACES,
  faqIntro:
    "Find answers to key questions regarding the Cascada 3-bedroom apartment specifications, starting price, payment milestones, ownership, and handover timelines.",
  faqs: buildCascadaFaqs({
    faq3: {
      q: "3. What is the size of the 3-bedroom apartment in Cascada?",
      a: "3-bedroom apartments at Cascada range from 1,534 to 2,812 sq ft. These are the largest homes in the project, suited to growing families.",
    },
    faq6: {
      q: "6. What is the price of a 3-bedroom apartment in Cascada at Waada?",
      a: "The floor plan card shows Ask For Price. On the project page, 3-bedroom prices start from AED 2,108,000. Confirm the exact price for your unit in writing before booking.",
    },
  }),
  leadFormSubtitle:
    "Leave a request and a broker will contact you today. Use the same form to request the price of your exact 3-bedroom unit and the detailed floor plan for its layout.",
  alertPropertyType: "Apartment",
  alertKeyRequirement: "3 Bedroom Apartment in Cascada Listing Alerts",
  alertFormName: "3 Bedroom in Cascada Alerts Modal",
  faqBgImg: "/BT/Cascada/original.webp",
  faqBgAlt: "Cascada at Waada FAQs background",
};

export default function ThreeBedroomApartmentCascadaPage() {
  return <PropertyListingClient config={THREE_BED_CASCADA_CONFIG} />;
}

