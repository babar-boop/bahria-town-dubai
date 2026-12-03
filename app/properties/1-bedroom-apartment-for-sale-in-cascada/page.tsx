import PropertyListingClient, {
  type PropertyListingConfig,
} from "../../components/PropertyListingClient";
import {
  CASCADA_AMENITIES,
  CASCADA_NEARBY_PLACES,
  buildCascadaFaqs,
  buildCascadaGallery,
} from "../../lib/cascadaListingData";

const ONE_BED_CASCADA_CONFIG: PropertyListingConfig = {
  breadcrumbLabel: "1BR Apartment in Cascada",
  h1: "1 Bedroom Apartment for Sale in Cascada at Waada, Dubai South",
  subtitle: "Waada, Dubai South · Handover Q4 2028 · Payment plan 10/60/30 on handover",
  priceText: "Ask For Price",
  priceSubline: "1 Bedroom · 760 sq ft · Off-Plan | Initial Sale · Category: Floor layout",
  heroAlt: "1 Bedroom Apartment for Sale in Cascada at Waada, Dubai South",
  gallery: buildCascadaGallery("1 Bedroom Apartment", "/BT/Cascada/original (1).webp"),
  details: [
    { icon: "type", label: "Property Type", value: "Apartment" },
    { icon: "beds", label: "Bedrooms", value: "1" },
    { icon: "size", label: "Size", value: "760 sq ft" },
    { icon: "category", label: "Category", value: "Floor layout" },
    { icon: "handover", label: "Hand Over", value: "Q4 2028" },
    { icon: "location", label: "Location", value: "Cascada at Waada · Dubai South" },
  ],
  descEyebrow: "Cascada at Waada · Dubai South",
  descHeading: "1 Bedroom Apartment for Sale in Cascada at Waada, Dubai South",
  descParagraphs: [
    "1 Bedroom Apartment for Sale in Cascada at Waada, Dubai South is a 1 bedroom apartment, sized at 760 sq ft, in Cascada at Waada, a 16-floor mid-rise off-plan tower in Waada, Dubai South, by BT Properties. Handover is planned for Q4 2028, with only 10% down payment on booking. The floor plan card shows Ask For Price, and prices for this type start from AED 1,088,000 on the project page. The tower has a cascading design, floor-to-ceiling windows and smart home technology, for a modern and comfortable home.",
    "The layout is simple and practical: a separate bedroom, a spacious living area and floor-to-ceiling windows that bring in natural light and open views. There is a proper living space for daily use and a private bedroom for rest. This 1-bedroom apartment suits a single professional, a couple, or an investor who wants the entry point into Cascada. It is also a good first home in Dubai South, close to the work hubs around Al Maktoum International Airport. Please request the detailed floor plan for this layout before you decide.",
  ],
  descExpandedParagraphs: [
    "Outside the apartment, residents can use a leisure pool and a kids' pool, an outdoor lounge and cabanas, and landscaped walkways and recreational lawns. There is also a state-of-the-art fitness center, yoga and meditation areas, children's play zones, a multi-purpose community room, and BBQ and picnic areas. The tower offers 24/7 security and concierge services, smart parking, and retail outlets and community cafes. Cascada sits inside the Waada master community, planned with green space and daily services close to home, so residents get a calm, suburban feel with easy city access.",
    "Cascada is in Dubai South, the large master-planned city built around Al Maktoum International Airport and the former Expo 2020 site, between Dubai and Abu Dhabi. Al Maktoum International Airport is around 10 minutes away, Dubai Marina is around 25 minutes away, Palm Jumeirah is around 30 minutes away, Downtown Dubai is around 35 minutes away and Dubai International Airport is around 45 minutes away. These are driving times in normal traffic.",
    "The payment plan is 10% on booking, 60% during construction and 30% on handover, with a 4% government fee payable separately. This is not a post-handover plan: the last 30% is due on handover in Q4 2028. The 1-bedroom size is 760 sq ft, as shown on the floor plan card. Cascada is freehold, so local and international buyers can own their unit outright. Please confirm the exact price, the exact payment schedule and the handover date for your selected unit in writing with the BT Properties sales team before you pay anything.",
  ],
  amenities: CASCADA_AMENITIES,
  amenitiesIntro: "Residents have access to the full amenity set of Cascada at Waada:",
  nearbyPlaces: CASCADA_NEARBY_PLACES,
  faqIntro:
    "Find answers to key questions regarding the Cascada 1-bedroom apartment specifications, starting price, payment milestones, ownership, and handover timelines.",
  faqs: buildCascadaFaqs({
    faq3: {
      q: "3. What is the size of the 1-bedroom apartment in Cascada?",
      a: "1-bedroom apartments at Cascada are sized at 760 sq ft, with a separate bedroom, a spacious living area and floor-to-ceiling windows.",
    },
    faq6: {
      q: "6. What is the price of a 1-bedroom apartment in Cascada at Waada?",
      a: "The floor plan card shows Ask For Price. On the project page, 1-bedroom prices start from AED 1,088,000, which is also the starting price for Cascada as a whole. Confirm the exact price for your unit in writing before booking.",
    },
  }),
  leadFormSubtitle:
    "Leave a request and a broker will contact you today. Use the same form to request the price of your exact 1-bedroom unit and the detailed floor plan for its layout.",
  alertPropertyType: "Apartment",
  alertKeyRequirement: "1 Bedroom Apartment in Cascada Listing Alerts",
  alertFormName: "1 Bedroom in Cascada Alerts Modal",
  faqBgImg: "/BT/Cascada/original.webp",
  faqBgAlt: "Cascada at Waada FAQs background",
};

export default function OneBedroomApartmentCascadaPage() {
  return <PropertyListingClient config={ONE_BED_CASCADA_CONFIG} />;
}

