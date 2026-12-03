import PropertyListingClient, {
  type PropertyListingConfig,
} from "../../components/PropertyListingClient";
import {
  CASCADA_2_AMENITIES,
  CASCADA_2_NEARBY_PLACES,
  buildCascada2Faqs,
  buildCascada2Gallery,
} from "../../lib/cascadaListingData";

const ONE_BED_CASCADA_2_CONFIG: PropertyListingConfig = {
  breadcrumbLabel: "1BR Apartment in Cascada 2",
  h1: "1 Bedroom Apartment for Sale in Cascada 2 at Waada, Dubai South",
  subtitle: "Waada, Dubai South · Handover March 2029 · Payment plan 10/60/30 post-handover over 24 months",
  priceText: "Ask For Price",
  priceSubline: "1 Bedroom · From 760 sq ft · Off-Plan | Initial Sale · Category: Floor layout",
  heroAlt: "1 Bedroom Apartment for Sale in Cascada 2 at Waada, Dubai South",
  gallery: buildCascada2Gallery("1 Bedroom Apartment", "/images/orig-cascada-exterior-2.jpg"),
  details: [
    { icon: "type", label: "Property Type", value: "Apartment" },
    { icon: "beds", label: "Bedrooms", value: "1" },
    { icon: "size", label: "Size", value: "From 760 sq ft" },
    { icon: "category", label: "Category", value: "Floor layout" },
    { icon: "handover", label: "Hand Over", value: "March 2029" },
    { icon: "location", label: "Location", value: "Cascada 2 at Waada · Dubai South" },
  ],
  descEyebrow: "Cascada 2 at Waada · Dubai South",
  descHeading: "1 Bedroom Apartment for Sale in Cascada 2 at Waada, Dubai South",
  descParagraphs: [
    "1 Bedroom Apartment for Sale in Cascada 2 at Waada, Dubai South is a 1 bedroom apartment, sized from 760 sq ft, in Cascada 2 at Waada, the second phase of the Cascada apartment development in Waada, Dubai South, by BT Properties. Handover is planned for March 2029, with only 10% down payment on booking. The floor plan card shows Ask For Price, because prices for Cascada 2 are released by phase. The project offers contemporary floor plans with premium fixtures.",
    "The layout is simple and practical: open living spaces, a fitted kitchen and a private balcony. There is a proper living area for daily use and a separate bedroom for rest, so the home feels open in the day and private at night. This 1-bedroom apartment suits a single professional, a couple, or an investor who wants the entry point into Cascada 2. It is also a good first home in Dubai South, close to the work hubs around Al Maktoum International Airport. Please request the detailed floor plan for this layout before you decide.",
  ],
  descExpandedParagraphs: [
    "Outside the apartment, residents can use a swimming pool and an infinity pool, a kids' pool and a kids' play area, and a gymnasium and fitness center. There is also a spa and sauna, a yoga court, a sports court, jogging and cycling trails, and a landscaped garden and parks. The phase offers a multi-purpose lounge and club house, a supermarket and retail outlets, restaurants and dining outlets, and a health care center, with indoor parking and 24/7 security and power backup. Cascada 2 sits inside the Waada master community, near its commercial and park spine.",
    "Cascada 2 is in Dubai South, the large master-planned city built around Al Maktoum International Airport and the former Expo 2020 site, between Dubai and Abu Dhabi. Al Maktoum International Airport is around 10 minutes away, Expo City Dubai is around 15 minutes away, Dubai Marina is around 25 minutes away, Palm Jumeirah is around 30 minutes away and Downtown Dubai is around 35 minutes away. These are driving times in normal traffic. The phase also connects directly to Emirates Road and Sheikh Mohammed bin Zayed Road for fast travel across Dubai.",
    "The payment plan is 10% on booking, 60% during construction and 30% post-handover over 24 months, with a 4% government fee payable separately. This is a post-handover plan: the last 30% is paid over 24 months after handover, unlike Cascada Phase 1, where it is due on handover. The 1-bedroom size starts from 760 sq ft, as shown on the floor plan card. Cascada 2 is freehold, so local and international buyers can own their unit outright. Please confirm the exact price, payment schedule and handover date for your selected unit in writing with the BT Properties sales team before you pay anything.",
  ],
  amenities: CASCADA_2_AMENITIES,
  amenitiesIntro: "Residents have access to the full amenity set of Cascada 2 at Waada:",
  nearbyPlaces: CASCADA_2_NEARBY_PLACES,
  faqIntro:
    "Find answers to key questions regarding the Cascada 2 1-bedroom apartment specifications, phase-released pricing, post-handover payment milestones, and handover timelines.",
  faqs: buildCascada2Faqs({
    faq3: {
      q: "3. What is the size of the 1-bedroom apartment in Cascada 2?",
      a: "1-bedroom apartments at Cascada 2 start from 760 sq ft, with open living spaces, fitted kitchens and private balconies.",
    },
    faq6: {
      q: "6. What is the price of a 1-bedroom apartment in Cascada 2 at Waada?",
      a: "The floor plan card shows Ask For Price. Prices for Cascada 2 are released by phase, so send an enquiry and the sales team will share the current phase price list for this apartment type. Confirm the exact price for your unit in writing before booking.",
    },
  }),
  leadFormSubtitle:
    "Leave a request and a broker will contact you today. Use the same form to request the current phase price for your exact 1-bedroom unit and the detailed floor plan for its layout.",
  alertPropertyType: "Apartment",
  alertKeyRequirement: "1 Bedroom Apartment in Cascada 2 Listing Alerts",
  alertFormName: "1 Bedroom in Cascada 2 Alerts Modal",
  faqBgImg: "/images/orig-cascada-fountain.jpg",
  faqBgAlt: "Cascada 2 at Waada FAQs background",
};

export default function OneBedroomApartmentCascada2Page() {
  return <PropertyListingClient config={ONE_BED_CASCADA_2_CONFIG} />;
}

