import PropertyListingClient, {
  type PropertyListingConfig,
} from "../../components/PropertyListingClient";
import {
  ALTURA_2_AMENITIES,
  ALTURA_2_NEARBY_PLACES,
  buildAltura2Faqs,
  buildAltura2Gallery,
} from "../../lib/altura2ListingData";

const TWO_BED_ALTURA_2_CONFIG: PropertyListingConfig = {
  breadcrumbLabel: "2BR Apartment in Altura 2",
  h1: "2 Bedroom Apartment for Sale in Altura 2 at Waada, Dubai South",
  subtitle: "Waada, Dubai South · Handover Q1 2029 · Payment plan 10/60/30 post-handover",
  priceText: "Ask For Price",
  priceSubline: "2 Bedrooms · Up to 1,252 sq ft · Off-Plan | Initial Sale · Category: Floor layout",
  heroAlt: "2 Bedroom Apartment for Sale in Altura 2 at Waada, Dubai South",
  gallery: buildAltura2Gallery("2 Bedroom Apartment", "/BT/altura 2/original (1).webp"),
  details: [
    { icon: "type", label: "Property Type", value: "Apartment" },
    { icon: "beds", label: "Bedrooms", value: "2" },
    { icon: "size", label: "Size", value: "Up to 1,252 sq ft" },
    { icon: "category", label: "Category", value: "Floor layout" },
    { icon: "handover", label: "Hand Over", value: "Q1 2029" },
    { icon: "location", label: "Location", value: "Altura 2 at Waada · Dubai South" },
  ],
  descEyebrow: "Altura 2 at Waada · Dubai South",
  descHeading: "2 Bedroom Apartment for Sale in Altura 2 at Waada, Dubai South",
  descParagraphs: [
    "2 Bedroom Apartment for Sale in Altura 2 at Waada, Dubai South is a 2 bedroom apartment, sized up to 1,252 sq ft, in Altura 2 at Waada, the second phase of the Altura development in Waada, Dubai South, by BT Properties. Handover is planned for Q1 2029, with only 10% down payment on booking. The price is available on request, because it depends on the floor, the view, the layout and the release. Prices in Altura 2 start from AED 899,000 for the project. The building has a clean geometric design, large windows with natural light, balconies and open views in select layouts, and 24/7 security and power backup, for a safe and comfortable family home.",
    "The layout gives you more space and more privacy: two bedrooms, a spacious living area and large windows that bring in natural light, with balconies in select layouts. There is room for a couple or a family, and the second bedroom can be used for children, guests or work. This 2-bedroom apartment suits a small family, a couple who wants a separate second bedroom, or an investor who wants a larger apartment in Dubai South. Please request the detailed floor plan for your exact layout before you decide, as sizes and balconies vary by layout.",
  ],
  descExpandedParagraphs: [
    "Outside the apartment, residents can use a swimming pool and infinity pool, a kids' pool and kids' play area, a gymnasium and fitness center, a spa and sauna, a yoga court and a sports court. There are also jogging and cycling trails, a landscaped garden, a multi-purpose lounge and club house, a supermarket and retail outlets, restaurants and dining outlets, a health care center and indoor parking. Altura 2 sits inside the Waada master community, which is planned with open spaces, green areas and walkable routes, so daily needs and leisure spaces are close to home.",
    "Altura 2 is in Dubai South, the large master-planned city built around Al Maktoum International Airport and the former Expo 2020 site, between Dubai and Abu Dhabi. Al Maktoum International Airport is around 7 minutes away, Expo City Dubai is around 10 minutes away, Dubai Marina is around 25-30 minutes away, Palm Jumeirah is around 30-35 minutes away and Downtown Dubai is around 35-40 minutes away. These are driving times in normal traffic.",
    "The payment plan is 10% on booking, 60% during construction and 30% post-handover, paid over 24 months after handover, with a 4% government fee payable separately. The 2-bedroom layouts run up to 1,252 sq ft, so the exact size depends on the unit and the release you choose. Please confirm the exact size, the exact price and the payment schedule for your selected unit in writing with the BT Properties sales team before you pay anything.",
  ],
  amenities: ALTURA_2_AMENITIES,
  amenitiesIntro: "Residents have access to the full amenity set of Altura 2 at Waada:",
  nearbyPlaces: ALTURA_2_NEARBY_PLACES,
  faqIntro:
    "Find answers to key questions regarding the Altura 2 2-bedroom apartment specifications, pricing on request, payment milestones, and handover timelines.",
  faqs: buildAltura2Faqs({
    faq3: {
      q: "3. What is the size of the 2-bedroom apartment in Altura 2?",
      a: "2-bedroom apartments at Altura 2 are sized up to 1,252 sq ft, with balconies in select layouts. Exact sizes vary by layout and release.",
    },
    faq6: {
      q: "6. What is the price of a 2-bedroom apartment in Altura 2 at Waada?",
      a: "Pricing is provided on request (Ask For Price) and varies by floor, view and release. Prices in Altura 2 start from AED 899,000 for the project. Confirm the exact unit price in writing with the BT Properties sales team before booking.",
    },
  }),
  leadFormSubtitle:
    "Leave a request and a broker will contact you today. Use the same form to request the price of your exact 2-bedroom unit and the detailed floor plan for its layout.",
  alertPropertyType: "Apartment",
  alertKeyRequirement: "2 Bedroom Apartment in Altura 2 Listing Alerts",
  alertFormName: "2 Bedroom in Altura 2 Alerts Modal",
  faqBgImg: "/BT/altura 2/original.webp",
  faqBgAlt: "Altura 2 at Waada FAQs background",
};

export default function TwoBedroomApartmentAltura2Page() {
  return <PropertyListingClient config={TWO_BED_ALTURA_2_CONFIG} />;
}

