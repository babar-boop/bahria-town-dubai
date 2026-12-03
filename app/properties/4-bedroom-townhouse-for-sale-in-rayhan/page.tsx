import PropertyListingClient, {
  type PropertyListingConfig,
} from "../../components/PropertyListingClient";
import {
  RAYHAN_AMENITIES,
  RAYHAN_NEARBY_PLACES,
  buildRayhanFaqs,
  buildRayhanGallery,
} from "../../lib/rayhanListingData";

const FOUR_BED_RAYHAN_CONFIG: PropertyListingConfig = {
  breadcrumbLabel: "4BR Townhouse in Rayhan 1",
  categoryHref: "/townhouses",
  categoryLabel: "Townhouses",
  relatedType: "Townhouse",
  h1: "4 Bedroom Townhouse for Sale in Rayhan 1 at Waada, Dubai South",
  subtitle: "Waada, Dubai South · Handover Q4 2028 · Payment plan 10/60/30 on handover",
  priceText: "Ask For Price",
  priceSubline: "4 Bedrooms · 2,934-2,943 sq ft · Off-Plan | Initial Sale · Category: Floor layout",
  heroAlt: "4 Bedroom Townhouse for Sale in Rayhan 1 at Waada, Dubai South",
  gallery: buildRayhanGallery("4 Bedroom Townhouse", "/BT/rayhan/original (6).webp"),
  details: [
    { icon: "type", label: "Property Type", value: "Townhouse" },
    { icon: "beds", label: "Bedrooms", value: "4" },
    { icon: "size", label: "Size", value: "2,934-2,943 sq ft" },
    { icon: "category", label: "Category", value: "Floor layout" },
    { icon: "handover", label: "Hand Over", value: "Q4 2028" },
    { icon: "location", label: "Location", value: "Rayhan 1 at Waada · Dubai South" },
  ],
  descEyebrow: "Rayhan 1 at Waada · Dubai South",
  descHeading: "4 Bedroom Townhouse for Sale in Rayhan 1 at Waada, Dubai South",
  descParagraphs: [
    "4 Bedroom Townhouse for Sale in Rayhan 1 at Waada, Dubai South is a 4 bedroom townhouse, sized at 2,934 to 2,943 sq ft, in Rayhan 1 at Waada, an off-plan townhouse project in Waada, Dubai South, by BT Properties. Handover is planned for Q4 2028. The floor plan card shows Ask For Price, and 4-bedroom prices are shared with the current price list on request. Rayhan 1 has 730 townhouses in total, and these are the largest homes in the project.",
    "The layout is made for a larger family. These 4-bedroom homes are positioned at the end of each cluster, which gives them extra privacy and openness, with a maid's room and private outdoor space. There is a bedroom for parents, bedrooms for children or guests, and a fourth bedroom that can also be used for work, with living space that stays open for dining and relaxing. This townhouse suits a larger family that needs four bedrooms every day. Please request the detailed floor plan for this layout before you decide.",
  ],
  descExpandedParagraphs: [
    "Outside the townhouse, residents can use a fully equipped gym and a swimming pool, with safe children's play areas. There are pedestrian, cycling and jogging networks, forest-inspired trails and landscaped open green spaces. The wider Waada master community has more than 10 km of walking, cycling and jogging networks and over 150,000 sq.m. of open green space, with a school and nursery and a community cultural center nearby. The clusters have Mediterranean-inspired landscaping and a focus on privacy and community living.",
    "Rayhan 1 is in Dubai South, the large master-planned city built around Al Maktoum International Airport and the former Expo 2020 site, between Dubai and Abu Dhabi. Al Maktoum International Airport is around 10 minutes away, Expo City Dubai is around 15 minutes away, Dubai Marina is around 25 minutes away, Palm Jumeirah is around 30 minutes away and Downtown Dubai is around 35 minutes away. These are driving times in normal traffic.",
    "The payment plan is 10% on booking, 60% during construction and 30% on handover, with a 4% government fee payable separately. This is an on-handover plan: the last 30% is due on handover, not after handover. The launch price of AED 2,700,000 was for a 3-bedroom townhouse, so do not take it as the 4-bedroom price. Rayhan 1 is registered with the Dubai Land Department as project number 3730, construction started in November 2025, and planned completion is 31 October 2028. Please confirm the exact price for your selected unit in writing before you pay anything.",
  ],
  amenities: RAYHAN_AMENITIES,
  amenitiesIntro: "Residents have access to the full amenity set of Rayhan 1 at Waada:",
  nearbyPlaces: RAYHAN_NEARBY_PLACES,
  faqIntro:
    "Find answers to key questions regarding the Rayhan 1 4-bedroom townhouse specifications, current price list, DLD registration, payment milestones, and handover timelines.",
  faqs: buildRayhanFaqs({
    faq3: {
      q: "3. What is the size of the 4-bedroom townhouse in Rayhan 1?",
      a: "4-bedroom townhouses at Rayhan 1 are sized at 2,934 to 2,943 sq ft. They are positioned at the end of each cluster, with a maid's room, extra privacy and openness, and private outdoor space.",
    },
    faq6: {
      q: "6. What is the price of a 4-bedroom townhouse in Rayhan 1 at Waada?",
      a: "The floor plan card shows Ask For Price. Four-bedroom prices are shared with the current price list on request. The launch price of AED 2,700,000 was for a 3-bedroom townhouse, so confirm the exact 4-bedroom price for your unit in writing before booking.",
    },
  }),
  leadFormSubtitle:
    "Leave a request and a broker will contact you today. Use the same form to request the current price list price for your exact 4-bedroom unit and the detailed floor plan for its layout.",
  alertPropertyType: "Townhouse",
  alertKeyRequirement: "4 Bedroom Townhouse in Rayhan 1 Listing Alerts",
  alertFormName: "4 Bedroom Townhouse in Rayhan 1 Alerts Modal",
  faqBgImg: "/BT/rayhan/original (8).webp",
  faqBgAlt: "Rayhan 1 at Waada FAQs background",
};

export default function FourBedroomTownhouseRayhanPage() {
  return <PropertyListingClient config={FOUR_BED_RAYHAN_CONFIG} />;
}

