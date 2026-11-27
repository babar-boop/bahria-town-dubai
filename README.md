# Bahria Town Dubai — Home Page (Next.js + Tailwind CSS)

Home page built from `Bahria_home_page_final.pdf` (Figma export, 1920px, 1 page).
Next.js 16.4.6 + React 19 + Tailwind CSS 4.3.3. No backend — front-end only v1.

## Run locally
```bash
npm install
npm run dev        # http://localhBTost:3000
npm run build      # production build
npm start          # serve the production build
```

## Sections (same order as the PDF)
Hero + floating pill nav, property search bar, Waada By BT Properties,
Explore Properties, Price Overview carousel, Payment Plan (20/40/40),
Amenities & Facilities, Project Gallery, Interactive Map (Altura / Cascada /
Rayhan / Raiha), Location Connectivity (07 / 25 / 30 mins), Why Invest,
SEO text blocks, FAQs accordion, Reels & Shorts, Get Price List / Book a
Viewing form, footer.

## Notes
- All photos are the PDF's own images, extracted and compressed into
  `public/images/` (hero, waada, explore, price, gallery, masterplan,
  why-invest, reels).
- Amenities: the PDF repeats the same 8 tiles twice (16 tiles). The site
  shows the 8 unique amenities once — tell me if you want the repeat.
- "Starting from 550 AED" is copied exactly as in the PDF — confirm the
  real starting price; it looks like a truncated figure.
- Lead form is front-end only (success message, no backend/CRM yet).
  WhatsApp button uses +971 50 000 0000 from the PDF — replace with the
  real number before going live.
- Other pages: send the remaining PDFs and they will be built in the
  same design system (same colours, fonts, header/footer).

## Content & SEO Text Updates Log

- **Updated `/dubai-south-community` Properties Cards to Project Detail Cards**: Updated `app/dubai-south-community/page.tsx` so `Apartment`, `Villa`, and `Townhouse` tabs display the respective `PROPERTY_DETAILS` projects (cover image, project name, plan, handover, `Ask For Price`), removed the `Featured Developer` eyebrow text, and made each full card link directly to `/project/<slug>`.

- **Fixed Case-Sensitive `/BT/Waada/` Image Paths for Linux/Vercel**: Replaced all 15 lowercase `/BT/waada/` paths in `app/data.ts` with `/BT/Waada/` to match `public/BT/Waada/` on case-sensitive Linux/Vercel servers.

- **Removed Hero Sidebar Price (`p.from`) on Project Detail Pages**: Removed `<p ...>{p.from}</p>` (e.g. `From AED 500,000`) above the `Register Interest` / `Download Brochure` buttons in `app/project/[slug]/PropertyDetailClient.tsx`.

- **Added `Apartments` to Navbar `Property Type` Dropdown**: Added `{ label: "Apartments", href: "/apartments" }` to `PROPERTY_TYPES` in `app/components/SiteHeader.tsx` (desktop & mobile menus).

- **Added `Apartments` to Navbar `Property Type` Dropdown**: Added `{ label: "Apartments", href: "/apartments" }` to `PROPERTY_TYPES` in `app/components/SiteHeader.tsx` (desktop & mobile menus).

- **Added Legacy SEO URL Redirects**: Added permanent redirects in `next.config.ts` for `/why-invest-in-dubai-bahria-town` → `/why-invest`, `/apartments-for-sale-in-bharia-town` → `/apartments`, `/townhouses-for-sale-in-bharia-town` → `/townhouses`, and `/villas-for-sale-in-bharia-town` → `/villas`.

- **Global Twitter / X Card & Dynamic Cover Image Metadata**: Updated `app/lib/seo.ts` (supporting external cover URLs and aligning `robots`/`googlebot` tags), `app/blog/[slug]/page.tsx`, and `app/properties/waada-altura-1br-hot-offer/layout.tsx` to use `buildPageMetadata` so every page outputs dynamic `twitter:card` (`summary_large_image`), `twitter:title`, `twitter:description`, and `twitter:image`.

- **Removed Phone Number from Global Footer**: Removed `+971 52 447 4422` (`CONTACT_PHONE_DISPLAY` / `CONTACT_PHONE_TEL`) from `app/components/SiteFooter.tsx`.

- **Updated Townhouses & Villas Copy on Home Page**: Replaced the 4 bullet items under `Townhouses & villas in Bahria Town Dubai` in `app/page.tsx` with the Rayhan 1 & Raiha paragraph copy.

- **Updated Home Page FAQs (`HOME_FAQS`)**: Replaced the Home page FAQs and `FaqSchema` in `app/page.tsx` with the 7 Waada-specific FAQs (escrow/Oqood safety, construction/handover, buying from abroad, payment plan, total cost/DLD fee, Golden Visa, resale before handover), keeping `FAQS` in `app/data.ts` unchanged for all other pages.

- **Added `See more` Toggle to Al Maktoum Airport Section**: Updated `app/page.tsx` so the Al Maktoum International Airport block shows the first paragraph with a `See more` button that expands the remaining two paragraphs (and `See less` to collapse), and adjusted the heading sizing (`sm:text-[27px] text-balance`) so it wraps cleanly without an orphan line.

- **Added `Construction Has Started: Your Money and Your Registration` Block**: Added the new heading and two-paragraph DLD escrow & Oqood registration block between `Raima Villas` and `Bahria Town Dubai project location` in `app/page.tsx`.

- **Updated `Why Buyers Choose Waada in Dubai South` 5 Bullets**: Replaced the 5 uppercase bullet labels in `app/page.tsx` (`#why-invest`) with the 5 detailed freehold, DLD escrow, tax-free, post-handover, and Golden Visa bullets with clean sentence formatting.

- **Updated Home `BT Properties in Dubai` Section Copy**: Replaced the two paragraphs in `#about` (`app/page.tsx`) with the new BT Properties / Waada / DLD escrow / Golden Visa copy and linked `"About page"` internally to `/about`.

- **Updated Home Hero Paragraph**: Replaced the hero paragraph text in `app/page.tsx` with the new BT Properties / Waada Dubai South freehold copy (keeping the `See more` jump link intact).

- **Added Geo, PWA & Googlebot Meta Tags**: Added `geo.region` (`AE-AZ`), `geo.placename` (`Dubai, UAE`), `mobile-web-app-capable` (`yes`), `apple-mobile-web-app-capable` (`yes`), and `<meta name="googlebot" content="index, follow">` in `app/layout.tsx`.

- **Added Google Tag (`G-1STXSCW80Z`) & Homepage `@graph` Schema**: Added the Google Tag Manager / `gtag` script (`G-1STXSCW80Z`) to `<head>` in `app/layout.tsx`, and added the full `@graph` JSON-LD schema from `schema.html` exclusively on the Home page (`app/page.tsx`).

- **Renamed `/project/phase-2` to `/project/waada-phase-2`**: Updated `PROPERTY_DETAILS` and `PROJECT_DETAIL_URL` in `app/data.ts`, metadata in `app/project/[slug]/page.tsx`, all sidebar/navigation links (`/apartments`, `/villas`, `/townhouses`, `ListingAlertsSidebar.tsx`, `StudioPropertyClient.tsx`), and added a permanent redirect `/project/phase-2` → `/project/waada-phase-2` in `next.config.ts`.

- **Updated Global `robots` Meta Tag Directives**: Added `"max-snippet": -1`, `"max-video-preview": -1`, and `"max-image-preview": "large"` directly to `robots` in `app/layout.tsx` so `<meta name="robots" content="index, follow, max-snippet:-1, max-video-preview:-1, max-image-preview:large" />` renders across all pages.

- **Updated Global Live Domain to `https://bahriatown-dubai.com`**: Updated `SITE_LIVE_ORIGIN` in `app/lib/contact.ts` from `https://bahria-town-dubai.vercel.app` to `https://bahriatown-dubai.com` (updating canonical tags, `metadataBase`, `/robots.txt`, `/sitemap.xml`, child sitemaps, and WhatsApp page links globally).

- **Added Google & Bing Verification Meta Tags**: Added `verification.google` (`google-site-verification`) and `verification.other["msvalidate.01"]` (Bing Webmaster verification) to `app/layout.tsx`.

- **Added `/properties/waada-altura-1br-hot-offer` to `page-sitemap.xml`**: Added `/properties/waada-altura-1br-hot-offer` to `PAGE_ENTRIES` in `app/sitemap/[file]/route.ts`.

- **Enabled `/properties/waada-altura-1br-hot-offer` for Live Production**: Removed the `NODE_ENV === "production"` `notFound()` guard from `app/properties/waada-altura-1br-hot-offer/page.tsx` so the page is accessible on both local and live production builds.

- **Enabled `/properties/waada-altura-1br-hot-offer` for Live Production**: Removed the `NODE_ENV === "production"` `notFound()` guard from `app/properties/waada-altura-1br-hot-offer/page.tsx` so the page is accessible on both local and live production builds.

- **Linked Altura Center Floor Plan Card to `/properties/waada-altura-1br-hot-offer`**: Added optional `href` to `floorPlans` in `app/data.ts` and `app/project/[slug]/PropertyDetailClient.tsx`, linking the `1 BR Waada Altura - Hot Offer` card (image, title, and `View floor plan` button) to `/properties/waada-altura-1br-hot-offer`.

- **Updated Altura Center Floor Plan Card (`/project/altura`)**: Renamed the middle card in `altura.floorPlans` (`app/data.ts`) from `1 Bedroom Apartment` to `1 BR Waada Altura - Hot Offer`, size `from 750 sq.ft`, and price `From AED 1,050,000`.

- **Deleted Dummy `/properties/studio-for-sale` Page**: Moved `StudioPropertyClient.tsx` into `app/properties/waada-altura-1br-hot-offer/StudioPropertyClient.tsx` and deleted the `app/properties/studio-for-sale` directory completely.

- **Renamed `/properties/studio-for-sale-second` to `/properties/waada-altura-1br-hot-offer`**: Moved the 1BR Altura Hot Offer page to `app/properties/waada-altura-1br-hot-offer/page.tsx` and updated `layout.tsx` metadata (`1 BR Waada Altura - Hot Offer`, new description, and canonical `/properties/waada-altura-1br-hot-offer`).

- **Dynamic Blog Detail FAQs from API**: Updated `app/lib/blogApi.ts` to map `faqs` (`faq_title` / `faq_description`) from `bahria-blog-detail-api`, and updated `app/blog/[slug]/BlogArticleClient.tsx` to render the article's API FAQs and hide the FAQs section + `FaqSchema` completely when the API returns no FAQs.

- **Studio Pages `INVEST IN OFF PLAN` Sidebar Internal Project Links**: Updated the `INVEST IN OFF PLAN` card in `app/properties/studio-for-sale/StudioPropertyClient.tsx` to link directly to the project detail pages (`/project/altura`, `/project/altura-2`, `/project/cascada`, `/project/cascada-2`, `/project/rayhan`, `/project/raima`, `/project/raiha`, `/project/phase-2`).

- **Studio Pages Listing Cards Updated (`Ask For Price` & Single-Row Buttons)**: Updated the apartment listing cards in `app/properties/studio-for-sale/StudioPropertyClient.tsx` to display `Ask For Price` instead of `AED ...` prices and aligned `Call`, `Email`, `WhatsApp`, and `View Project` on one row (`sm:flex-nowrap`).

- **Updated `/properties/studio-for-sale-second` to 1BR Altura Offer Content**: Updated 2-line H1 (`HOT OFFER | WAADA – ALTURA` / `1BR Apartment for Sale in Dubai South`), subtitle, right-aligned price block (`AED 1,050,000`, `1 Bedroom · 750 sq.ft. · Off-Plan | Initial Sale` aligned above the right sidebar), gallery images from `/BT/Altura/`, Property details, long description, 10 FAQs, and layout metadata exclusively for `/properties/studio-for-sale-second` (leaving `/properties/studio-for-sale` unchanged).

- **Added `/properties/studio-for-sale-second` Page**: Created `app/properties/studio-for-sale-second/page.tsx` and `app/properties/studio-for-sale-second/layout.tsx` reusing `StudioPropertyClient` from `app/properties/studio-for-sale/StudioPropertyClient.tsx` with the same layout, content, and production `notFound()` guard.

- **Removed Robot Verification & Privacy Link from Global LeadForm**: Removed the `"I'm not a robot — verify before submitting"` checkbox (and its `verified` guard) and the `"Privacy Policy"` link from `app/components/LeadForm.tsx` across all pages.

- **Project Detail Overview CTA Updated**: Replaced the `Download Brochure` button text under Property Overview in `app/project/[slug]/PropertyDetailClient.tsx` with `BT Payment Plan Offer` across all project detail pages (`/project/*`).

- **Lead Submission `sub_source` Updated**: Updated `app/lib/submitLead.ts` and `app/api/lead/route.ts` to send `"bahriatown-dubai.com"` as `sub_source` on every lead submission.

- **Studio Detail Page Hidden in Production (`/properties/studio-for-sale`)**: Added a `process.env.NODE_ENV === "production"` -> `notFound()` guard in `app/properties/studio-for-sale/page.tsx` so `/properties/studio-for-sale` remains accessible on local dev (`npm run dev`) while returning `404` on live production builds.

- **Dynamic Blog Listing & Detail API Integration**: Connected `/blog` (`app/blog/page.tsx` + `app/blog/BlogListingClient.tsx`) and `/blog/[slug]` (`app/blog/[slug]/page.tsx` + `app/blog/[slug]/BlogArticleClient.tsx`) to `bahria-blog-api` and `bahria-blog-detail-api` via `app/lib/blogApi.ts` (4 top cards + 6 bottom cards = 10 cards on `/blog`, dynamic HTML detail content + SEO metadata on `/blog/[slug]`), and allowed `uae-offplan.com` / `admin.uae-offplan.com` in `next.config.ts` `images.remotePatterns`.

- **Home Payment Plan Heading Theme & SEO Intro Heading Cleanup**: Styled `"Bahria Town Dubai Prices & Payment Plan"` in `app/page.tsx` with the site theme (`font-display text-ink` + `text-gold` instead of `font-poppins text-navy`), and removed the `"Our Blogs"` / `"Lifestyle For Residents"` heading block from `#lifestyle`.

- **Moved Global Disclaimer Below Form & Above Footer**: Updated `app/components/LeadForm.tsx` and `app/components/DisclaimerSection.tsx` so `<DisclaimerSection />` renders after the lead form and directly above `<SiteFooter />` globally across all pages.

- **Project Detail Floor Plan Images Updated**: Updated `floorPlans` in `app/data.ts` to use the new `/Floor plan images (2)/...` images for Altura (`Altura floor plan`), Cascada (`Cascada 1`), Cascada 2 (`Cascada 2`), and Raiha (`Raiha`), and `/Blurred L-Shaped Apartment Floor Plan.png` for the remaining project detail pages (`altura-2`, `rayhan`, `raima`).

- **Home Page Video Section & Hero Watch Video Autoplay**: Added a new `#watch-video` section in `app/page.tsx` directly above Amenities rendering `/BT%20Properties(English).mp4`, and updated the hero `Watch Video` button to scroll smoothly to `#watch-video` and auto-play the video (with `Explore Properties` CTA in the section).

- **Removed Waada Floor Plan Section (`/project/waada` Only)**: Hid the `Floor Plan` section and its tab on `/project/waada` (`p.slug === "waada"`) in `app/project/[slug]/PropertyDetailClient.tsx`, while keeping Floor Plan intact on all other project detail pages.

- **Global Recommended Searches Text Update**: Updated `"All properties for sale in Waada"` to `"Properties for sale in Waada"` across `app/components/ListingAlertsSidebar.tsx`, `app/components/TypeListingClient.tsx`, and `app/properties/studio-for-sale/StudioPropertyClient.tsx`.

- **Blog Detail 2-Column Layout with Apartments-Style Sidebar**: Updated `app/blog/[slug]/BlogArticleClient.tsx` to align article content on the left (`max-w-7xl`, `lg:grid-cols-[1fr_340px]`) and added `ListingAlertsSidebar` (`app/components/ListingAlertsSidebar.tsx`) on the right with the "Be the first to hear about new properties" alert card + modal, "Recommended searches", and "Invest in Off Plan" cards.

- **Global Disclaimer Section**: Extracted `DisclaimerSection` (`app/components/DisclaimerSection.tsx`) and rendered it inside `LeadForm.tsx` (directly above the form) as well as on `/contact`, `/privacy-policy`, and `/terms-and-conditions`, so the `DISCLAIMER` section appears globally across the website in the same position and style.

- **Navbar `Faqs` Replaced with `Property Type` Dropdown**: Replaced `Faqs` in `app/components/SiteHeader.tsx` (desktop & mobile menus) with a `Property Type` dropdown containing `Properties` (`/properties`), `Villas` (`/villas`), and `Townhouses` (`/townhouses`), matching the `Projects` dropdown styling.

- **Removed Gallery `+10 more` / `+N more` Overlay Badge Globally**: Removed the `+ 10 more` overlay badge from the 4th gallery thumbnail in `app/project/[slug]/PropertyDetailClient.tsx` (all `/project/*` pages) and the `+{GALLERY_IMAGES.length - 3} more` overlay badge from `app/properties/studio-for-sale/StudioPropertyClient.tsx`.
- **2026-11-26**: Replaced full body copy on Terms & Conditions (`app/terms-and-conditions/page.tsx`, 15 sections) and Privacy Policy (`app/privacy-policy/page.tsx`, 15 sections) with the new `bahriatown-dubai.com` legal content supplied by the SEO team, linking `/contact` and `/privacy-policy`.
- **2026-11-26**: Global FAQs section across all pages (`page.tsx`, `about`, `blog`, `blog/[slug]`, `TypeListingClient`, `dubai-south-community`, `master-plan`, `PropertyDetailClient`, `properties`, `studio-for-sale`, `why-invest`):
  - Renamed `/FAQs` badge to `FAQS` (removed leading slash).
  - Removed the top-right `View All` button (`href="#contact"`) from the FAQ header.
- **2026-11-26**: Added global `See more` jump links at the end of hero paragraphs scrolling to `#seo-content` (matching Home's `#lifestyle`) across all pages with Hero + Long Content:
  - `/dubai-south-community`, `/why-invest`, `/apartments`, `/villas`, `/townhouses`, `/properties`, `/prices`, and `/payment-plan` (in addition to `/`).
- **2026-11-26**: Global long-content SEO headings (`TypeListingClient.tsx`, `dubai-south-community/page.tsx`, `payment-plan/page.tsx`, `why-invest/page.tsx`, `properties/page.tsx`, `PropertyDetailClient.tsx`):
  - Converted all long-content `<h3>` section headings (`text-[22px] sm:text-[24px]`) to `<h2>`.
  - Converted all long-content `<h4>` sub-headings (`text-[17px]`) to `<h3>` and added `font-display` (`Inria Serif`) so both `<h2>` and `<h3>` share the exact same font family.
- **2026-11-26**: Global Interactive Masterplan section (`app/project/[slug]/PropertyDetailClient.tsx`): updated all 9 project detail pages to render the 5 `DISTRICTS` (including `Raima`) as direct internal links (`/project/altura`, `/project/cascada`, `/project/rayhan`, `/project/raima`, `/project/raiha`) with arrow icon and hover highlight, matching the Home page.
- **2026-11-26**: Dubai South Community page (`app/dubai-south-community/page.tsx`): split Hero `<h1>` cleanly into 2 lines (`Property for Sale in` / `Dubai South by BT Properties`).
- **2026-11-26**: Dubai South Community page (`app/dubai-south-community/page.tsx`): split Hero `<h1>` cleanly into 2 lines (`Property for Sale in` / `Dubai South by BT Properties`).
- **2026-11-26**: Why Invest residence cards (`app/data.ts` & `app/why-invest/page.tsx`):
  - Removed `– Q1 2029` from `3 Bedroom Apartment` handover (now `Q4 2028`).
  - Adjusted card footer spacing (`gap-2`, `whitespace-nowrap`, `text-[14px]`) so `Plan`, `Handover`, and `Ask For Price` fit cleanly on one row without wrapping or colliding.
- **2026-11-26**: Why Invest residence cards (`app/data.ts` & `app/why-invest/page.tsx`):
  - Removed `– Q1 2029` from `3 Bedroom Apartment` handover (now `Q4 2028`).
  - Adjusted card footer spacing (`gap-2`, `whitespace-nowrap`, `text-[14px]`) so `Plan`, `Handover`, and `Ask For Price` fit cleanly on one row without wrapping or colliding.
- **2026-11-26**: Global Payment Plan milestones (`app/data.ts` & `app/project/[slug]/PropertyDetailClient.tsx`):
  - Removed subtitle lines (`10% Down payment`, `55% During construction`, `5% On handover`, `30% Post-handover...`, etc.) across all `/project/*` pages.
  - Capitalized all milestone headings globally (`On Booking`, `During Construction`, `On Handover`, `Post-Handover`).
- **2026-11-26**: Home page Hero (`app/page.tsx`):
  - Removed the right-side hero arrow icon (`aria-label="Next"`).
  - Added a `See more` link at the end of the hero paragraph that smoothly scrolls to the `#lifestyle` ("Lifestyle For Residents") section.
- **2026-11-26**: Home page Hero (`app/page.tsx`):
  - Removed the right-side hero arrow icon (`aria-label="Next"`).
  - Added a `See more` link at the end of the hero paragraph that smoothly scrolls to the `#lifestyle` ("Lifestyle For Residents") section.
- **2026-11-26**: Home page Interactive Masterplan section (`app/data.ts` & `app/page.tsx`):
  - Added `Raima` (`4 Bedroom Semi-Detached Villas`) to `DISTRICTS` alongside `Altura`, `Cascada`, `Rayhan`, and `Raiha`.
  - Converted all 5 district items into direct internal links (`/project/altura`, `/project/cascada`, `/project/rayhan`, `/project/raima`, `/project/raiha`) with hover district highlight.
- **2026-11-26**: Home page Interactive Masterplan section (`app/data.ts` & `app/page.tsx`):
  - Added `Raima` (`4 Bedroom Semi-Detached Villas`) to `DISTRICTS` alongside `Altura`, `Cascada`, `Rayhan`, and `Raiha`.
  - Converted all 5 district items into direct internal links (`/project/altura`, `/project/cascada`, `/project/rayhan`, `/project/raima`, `/project/raiha`) with hover district highlight.
- **2026-11-26**: Home page Payment Plan (`app/page.tsx`): removed the 4 subtitle lines (`10% down payment · 10% paid`, `Paid in stages · 65% paid before handover`, `When you receive the keys · 70% paid`, `30% over 2 years after completion · 100% paid`) and capitalized the milestone headings (`On Booking`, `During Construction`, `On Handover`, `Post-Handover · 2 Years`).
- **2026-11-26**: Upgraded XML sitemap to a structured `<sitemapindex>` (`app/sitemap.xml/route.ts` + `app/sitemap/[file]/route.ts`, replacing flat `app/sitemap.ts`):
  - `/sitemap.xml` lists 3 sub-sitemaps: `/sitemap/page-sitemap.xml` (15 main/category/legal pages, excluding `/properties/studio-for-sale`), `/sitemap/project-sitemap.xml` (9 project detail pages), and `/sitemap/blog-sitemap.xml` (7 blog articles).
- **2026-11-25**: Added dynamic `app/sitemap.ts` (`/sitemap.xml`) and `app/robots.ts` (`/robots.txt`):
  - Includes all 31 active pages (15 main/category/legal pages, 9 `/project/[slug]` pages, 7 `/blog/[slug]` articles) using `SITE_LIVE_ORIGIN`.
  - Explicitly excludes `/properties/studio-for-sale` as requested.
- **2026-11-25**: Updated SEO Title, Description (with OG/Twitter/canonical via `buildPageMetadata`) and `<h1>` headings for 6 pages:
  - `/villas`, `/apartments`, `/townhouses`, `/master-plan`, `/prices`, `/payment-plan`.
- **2026-11-25**: Replaced SEO Title, Description (with OG/Twitter/canonical via `buildPageMetadata`) and `<h1>` headings for 8 pages:
  - `/project/waada`, `/project/altura`, `/project/rayhan`, `/project/raima`, `/project/raiha`, `/project/phase-2` (`app/project/[slug]/page.tsx` & `PropertyDetailClient.tsx`)
  - `/why-invest` (`app/why-invest/layout.tsx`)
  - `/properties` (`app/properties/layout.tsx` & `app/properties/page.tsx`)
- **2026-11-25**: Dubai South Community page (`app/dubai-south-community/page.tsx`):
  - Updated Hero `<h1>` to `Property for Sale in Dubai South by BT Properties`.
  - Removed the `Why Dubai South?` icon slider section (`#why-dubai-south`).
- **2026-11-25**: Removed `/community` (`Waada — Master Community`):
  - Deleted `app/community` folder completely.
  - Removed `Waada — Master Community` from `PROJECTS` and `PROJECT_DETAIL_URL` in `app/data.ts` (so it no longer appears in the Projects dropdown).
  - Updated Footer `Communities` link (`app/components/SiteFooter.tsx`) to `/dubai-south-community` and added permanent redirect `/community` -> `/dubai-south-community` in `next.config.ts`.
- **2026-11-25**: Removed `/community` (`Waada — Master Community`):
  - Deleted `app/community` folder completely.
  - Removed `Waada — Master Community` from `PROJECTS` and `PROJECT_DETAIL_URL` in `app/data.ts` (so it no longer appears in the Projects dropdown).
  - Updated Footer `Communities` link (`app/components/SiteFooter.tsx`) to `/dubai-south-community` and added permanent redirect `/community` -> `/dubai-south-community` in `next.config.ts`.
- **2026-11-25**: Home page Hero (`app/page.tsx`): unified both lines of the `<h1>` heading to use `font-display` (removed `font-script` from the second line).
- **2026-11-25**: Home page Hero (`app/page.tsx`): unified both lines of the `<h1>` heading to use `font-display` (removed `font-script` from the second line).
- **2026-11-25**: SEO Title + Description (with canonical, Open Graph and Twitter via `buildPageMetadata`) updated for `/` (`app/layout.tsx`) and `/dubai-south-community` (`app/dubai-south-community/layout.tsx`).
- **2026-11-25**: Home page Hero (`app/page.tsx`): updated `<h1>` heading to `BT Properties Dubai: Off-Plan Projects in Dubai South`.
- **2026-11-25**: Dubai South Community page (`app/dubai-south-community/page.tsx`): removed the summary line (`{visibleSale.length} apartments · Waada by BT Properties · Plan 70/30 · Handover Q4 2028 · Starting prices, AED`) above the property cards grid.
- **2026-11-25**: Dubai South Community page (`app/dubai-south-community/page.tsx`) internal links:
  - `BT Properties` ("What Is Offered at Waada") -> `/`
  - `Waada Dubai price` ("Waada Dubai Price and Waada Dubai South Price") -> `/prices`
  - `BT Properties Waada payment plan` ("BT Properties Waada Payment Plan") -> `/payment-plan`
  - `Waada townhouses` ("Waada Dubai Townhouses and Waada Townhouses Dubai South") -> `/townhouses`
- **2026-11-25**: Dubai South Community page (`app/dubai-south-community/page.tsx`):
  - Replaced card prices (`From AED ...`) with `Ask For Price` (`Price` label).
  - Updated all 4 rows in the `Indicative starting point` column of the Waada price table to `On request`.
- **2026-11-25**: Payment Plan page (`app/payment-plan/page.tsx`):
  - Replaced hero heading `Payment Plan` with `BT Dubai Payment Plan`.
  - Removed `Bahria Town Dubai Payment Plan` heading above the intro paragraph.
  - Linked `BT Properties Dubai` in the intro paragraph to the Home page (`href="/"`).
- **2026-11-25**: Prices page (`app/prices/page.tsx`):
  - Replaced hero heading `Prices` with `Bahria Town Dubai`.
  - Removed `Bahria Town Dubai Price List` heading above the price table and removed the em-dash (`—`) from the intro paragraph.
  - Replaced all `AED ...` values in the price overview table with `Ask For Price`.
  - Replaced the bottom SEO section with the 8 new `<h2>` sections and added internal links across paragraphs and bullets (`/project/waada`, `/apartments`, `/townhouses`, `/villas`, `/payment-plan`, `/project/altura`, `/project/altura-2`, `/project/cascada`, `/project/rayhan`, `/project/raiha`, `/project/raima`, `/master-plan`, `/dubai-south-community`, `/`, `/about`, `/contact`).
- **2026-11-25**: Villas (`/villas`) & Townhouses (`/townhouses`) pages (`app/villas/page.tsx`, `app/townhouses/page.tsx`):
  - Updated hero intro text on both pages as requested.
  - Enabled `askForPrice: true` (`Ask For Price` on all listing cards and "More from Waada" cards).
  - Updated sidebar `Invest in Off Plan` box with direct links to all 8 project detail pages.
  - Linked `BT Properties` in the first SEO section paragraph on both pages to the Home page (`href="/"`).
- **2026-11-25**: Apartments page (`app/apartments/page.tsx` & `app/components/TypeListingClient.tsx`):
  - Updated hero intro text to: *"Explore apartments for sale in Waada by BT Properties, Dubai South. Studio to 3-bedroom units in Altura and Cascada with flexible payment plans."*
  - Replaced all `AED ...` prices on listing cards and "More from Waada" cards with `Ask For Price`.
  - Updated sidebar `Invest in Off Plan` box with direct links to all project detail pages (`/project/altura`, `/project/altura-2`, `/project/cascada`, `/project/cascada-2`, `/project/rayhan`, `/project/raima`, `/project/raiha`, `/project/phase-2`).
  - Linked `BT Properties` in the "Apartments for Sale in Waada Dubai South" paragraph to the Home page (`href="/"`).
- **2026-11-25**: Navbar (`app/components/SiteHeader.tsx`): updated `Make an Appointment` (desktop & mobile) and `Request a Call` links so clicking them smoothly scrolls to the `#contact` form on the current page (falling back to `/#contact` only if the current page has no `#contact` form).
- **2026-11-25**: Footer (`app/components/SiteFooter.tsx`): updated `Register Interest` and `Download Brochure` links so clicking them smoothly scrolls to the `#contact` form on the current page (falling back to `/#contact` only if the current page has no `#contact` form).
- **2026-11-25**: Footer (`app/components/SiteFooter.tsx`): updated `Register Interest` and `Download Brochure` links so clicking them smoothly scrolls to the `#contact` form on the current page (falling back to `/#contact` only if the current page has no `#contact` form).
- **2026-11-25**: About Us page (`app/about/page.tsx`):
  - Removed all em-dashes (`—`) across visible copy (Story points, Our Story, BT in Dubai, Villa Community badge, BT Properties intro).
  - Replaced `Bahria Town Dubai` in the "Bahria Town in Dubai" section with `Bahria By BT Properties` and added an internal link to the Home page (`href="/"`).
- **2026-11-25**: Migrated `/investment` globally to `/why-invest` (`app/why-invest/`) and updated page content:
  - Moved `app/investment` -> `app/why-invest`, updated `next.config.ts` permanent redirect (`/investment` -> `/why-invest`), and updated all site-wide links (`SiteHeader`, `SiteFooter`, `TypeListingClient`, `StudioPropertyClient`, `why-invest/layout.tsx`).
  - Removed `AED 460,000 / Entry price from` stat and adjusted Stats Strip to 3 balanced columns (`0% Capital gains tax`, `10YR Golden Visa`, `70/30 Payment plan`).
  - Replaced `AED ...` prices on all 8 residence cards and in the Golden Visa qualifying box with `Ask For Price`.
  - Removed the "Smaller residences can be combined..." paragraph from the Golden Visa box.
- **2026-11-25**: Home page About section (`app/page.tsx`): replaced 2-line `Bahria Town Dubai / Properties in Dubai` heading with single-line `BT Properties in Dubai`.
- **2026-11-25**: Footer (`app/components/SiteFooter.tsx`): combined `Dubai, United Arab` and `Emirates` onto a single line `Dubai, United Arab Emirates`.
- **2026-11-25**: Home page SEO text (`app/page.tsx`): converted the 10 main section headings (Villas for sale, Plots for sale, Luxury amenities, Properties in Bahria Town Dubai, project location, prices, form registration, infrastructure, bookings FAQ, foreigners FAQ) to `<h2>` (`text-[20px] font-semibold text-gold-dark`), flattened nested container, and refined spacing (`space-y-6` / `space-y-5`).
- **2026-11-25**: Home page SEO text (`app/page.tsx`): replaced the "Bahria Town projects" / "Waada by BT Properties" / "ALTURA" blocks with new "Waada by BT Properties Projects" content:
  - H2: "Waada by BT Properties Projects"; H3s: Altura, Altura Phase 2, Cascada 1, Cascada 2, Rayhan 1, Raiha Villas, Raima Villas.
  - Internal links: Waada -> `/project/waada`, Altura -> `/project/altura`, Altura Phase 2 -> `/project/altura-2`, Cascada 1 -> `/project/cascada`, Cascada 2 -> `/project/cascada-2`, Rayhan 1 -> `/project/rayhan`, Raiha -> `/project/raiha`, Raima -> `/project/raima` (headings + first mention in each paragraph + cross-mentions).
- **2026-11-25**: `/blog` SEO title updated: "Waada Latest News & Launch Updates 2025 | BT Properties" -> "Waada Latest News & Launch Updates 2026-2027" (exact SEO text, no suffix) (`app/blog/layout.tsx`). Description unchanged.
- **2026-11-25**: Home page "Ask For Price" modal (`app/page.tsx`): phone field replaced with `PhoneInput` (country flag dropdown, local SVG flags, auto country detection, phone validation) matching the other site forms.
- **2026-11-25**: SEO Title + Description (with canonical, Open Graph and Twitter via `buildPageMetadata`) set exactly as supplied by SEO team for 9 pages:
  - `/investment` (`app/investment/layout.tsx`), `/contact` (`app/contact/layout.tsx`), `/privacy-policy`, `/terms-and-conditions`, `/prices`, `/payment-plan`, `/properties` (`app/properties/layout.tsx`), `/master-plan` (`app/master-plan/layout.tsx`), `/blog` (`app/blog/layout.tsx`).
  - OG/Twitter image: default `/images/orig-waada-aerial-masterplan.jpg` (privacy/terms keep `orig-waada-community-pool.jpg`).
- **2026-11-25**: Home page Price Overview (`app/page.tsx`):
  - Card prices ("From AED ...") replaced with "Ask For Price" on all slider cards.
  - "Explore apartments, townhouses, & villas by Waada by BT Properties" button now opens an enquiry modal (Full Name, Email, Phone, Message) submitting via `submitLead` (form name "Price Overview Enquiry Modal").
- **2026-11-25**: Home page "Explore Properties" cards (`app/page.tsx`):
  - Removed "Starting from AED ..." text from all 3 cards.
  - Internal links: Apartment -> `/apartments`, Villa -> `/villas`, Townhouses -> `/townhouses` (previously `#contact`).
- **2026-11-25**: Added 5 FAQs and Lead Contact Form before Footer on `/properties/studio-for-sale`:
  - 5 studio-tailored interactive accordion FAQs with Schema.org JSON-LD structured data (`<FaqSchema />`).
  - Full `<LeadForm />` with Name, Email, international PhoneInput with local SVG flags, Project selector, and lead submission handling.
  - Correct layout sequence ensured: Gallery & Details -> Description -> Amenities -> 4 Apartment Cards -> FAQs -> Lead Form -> Footer.
- **2026-11-25**: Added 4 Apartment Listing Cards to `/properties/studio-for-sale`:
  - Positioned directly underneath the Amenities & Facilities section in the left column.
  - Matches the exact UI from `/apartments` (Studio AED 460K, 1-Bed AED 847K, 2-Bed AED 1.22M, 3-Bed AED 1.655M) with dynamic monthly verified label, handover, 70/30 payment plan, and Call, Email, WhatsApp, and View Project CTAs.
  - Sticky right sidebar maintains smooth scroll down alongside the new apartment cards.
- **2026-11-24**: Updated Altura property details specs on `/properties/altura`:
  - Size replaced: `400–1,109 sq ft` -> `400–1277 sq ft`
  - Current specs: Studio–2 Beds | 400–1277 sq ft | Apartment | Off-plan (Handover Q1 2029)
- **2026-11-24**: Updated Altura overview, features, and payment plan in `app/data.ts`:
  - Overview: Updated Altura community description with handover & price details.
  - Features: Updated to 5 bullet points (Signature Tower Design, Flexible Layouts, Private Terrace & Balcony, Flexible Payment Plan, Self-Sufficient Community).
  - Payment plan: Adjusted to 3 stages (10% On booking, 60% During construction, 30% On handover).
- **2026-11-24**: Replaced Amenities & Facilities list and icons in `app/components/AmenityIcon.tsx` with 13 project amenities:
  - State-of-the-art fitness center (fitness icon)
  - Outdoor gym & yoga studio (yoga icon)
  - Adult infinity pool (infinity pool icon)
  - Children’s pool and water play zone (water play icon)
  - Rooftop terrace with panoramic views (rooftop terrace icon)
  - Landscaped gardens (gardens icon)
  - Games court and multi-use sports area (sports court icon)
  - BBQ areas (bbq icon)
  - Children’s play zone (kids play icon)
  - Concierge and 24/7 security (security shield icon)
  - Smart parking (smart parking icon)
  - High-speed elevators (elevator icon)
  - Retail outlets at the podium level (retail store icon)
- **2026-11-24**: Updated "Landscaped gardens" icon in `app/components/AmenityIcon.tsx` to a blooming flower & garden plant design on landscaped ground.
- **2026-11-24**: Updated Altura Floor Plans (size & price) in `app/data.ts`:
  - Studio Apartment: 400–442 sq ft | From AED 460,000 (460K AED)
  - 1 Bedroom Apartment: 744–757 sq ft | From AED 847,000 (847K AED)
  - 2 Bedroom Apartment: 1130–1277 sq ft | From AED 1.2M (1.2M AED)
- **2026-11-24**: Replaced FAQs on `/properties/altura` with 8 Altura at Waada specific questions & answers in `app/data.ts`:
  - What is Altura at Waada price?
  - What is Altura at Waada payment plan?
  - What are Altura at Waada floor plans?
  - What is Altura at Waada handover date?
  - Where is Altura at Waada located?
  - What types of apartments are available at Altura at Waada?
  - Is Altura at Waada an off-plan project?
  - Who is developing Altura at Waada?
- **2026-11-24**: Fixed FAQ accordion layout bug on `/properties/altura`:
  - Resolved row stretching issue where opening one FAQ distorted the adjacent FAQ into an elongated blank card.
  - Split grid into two independent accordion columns (`items-start` + `space-y-4`) so opening any card expands only its own column without affecting adjacent cards.
- **2026-11-24**: Replaced SEO content blocks above FAQs on `/properties/altura`:
  - Added full Altura at Waada overview, unit types (Studio, 1 Bed, 2 Bed), pricing & booking status, possession timeline, and location details.
  - Added styled Key Project Highlights table matching theme colors.
  - Headings styled with theme gold (`text-gold-dark`).
- **2026-11-24**: Adjusted vertical spacing and padding in SEO content blocks above FAQs on `/properties/altura`:
  - Reduced section padding (`py-20` -> `py-10`) and block gaps (`space-y-10` -> `space-y-6`).
  - Tightened heading margins and list spacings for a more compact and readable layout.
- **2026-11-24**: Implemented Global Rule for automatic visitor country flag detection in `app/components/LeadForm.tsx`:
  - Phone input now auto-detects the user's country using IP geolocation and timezone fallback.
  - Automatically displays the user's country flag and country dial code globally across all lead forms on the site.
- **2026-11-24**: Fixed UI freeze / re-render loop in `app/components/LeadForm.tsx`:
  - Resolved re-render loop by decoupling country detection with `useRef(false)` guard and single mount-time execution.
  - Restored full interactivity and clickability across all buttons, dropdowns, tabs and accordions.
- **2026-11-24**: Upgraded tab bar navigation on `/properties/altura`:
  - Converted Overview, Floor Plan, Payment Plan, Amenities, and Location tabs to anchor links with explicit hash targets (`href="#floor-plan"` etc.).
  - Added smooth scroll + URL redirect behavior so clicking any tab smoothly navigates to that section and updates URL hash.
- **2026-11-24**: Fixed and upgraded FAQ accordion buttons on `/properties/altura`:
  - Refactored state from single-open index to multi-toggle array (`openFaqs: number[]`), enabling independent opening and closing of each FAQ item.
  - Added explicit `type="button"`, `cursor-pointer`, and inner element `pointer-events-none` to guarantee reliable click handling on all browsers.
- **2026-11-24**: Centered Key Project Highlights table columns (`Feature` and `Details`) on `/properties/altura`:
  - Set center alignment on table headers and rows for both columns.
- **2026-11-24**: Fixed Projects navbar dropdown hover & click in `app/components/SiteHeader.tsx`:
  - Added CSS `group-hover:block` alongside React state for instant 60fps hover display.
  - Eliminated transparent margin gap (`mt-2` -> `pt-1`) preventing mouseout collapse when moving cursor down to menu.
- **2026-11-24**: Aligned Key Project Highlights table text in straight column format on `/properties/altura`:
  - Converted table rows and headers to use centered column containers with straight left text alignment (`text-left`).
  - Column 1 (`Feature`) text lines all align along a straight vertical baseline, centered horizontally within the left half.
  - Column 2 (`Details`) text lines all align along a straight vertical baseline, centered horizontally within the right half.
  - Eliminated ragged/zigzag edges ("tehra mehra") caused by pure text-center while preserving centered placement.
- **2026-11-24**: Upgraded Projects navbar dropdown items to native `<a>` anchor links in `app/components/SiteHeader.tsx`:
  - Replaced `<button type="button">` with native `<a href={PROJECT_DETAIL_URL[key]}>` tags for both desktop and mobile menus.
  - Guarantees instant native redirection when clicking anywhere on the project item or text.
  - Removed stray `onMouseLeave` on outer nav wrapper that was interrupting click events.
  - Added full keyboard, middle-click and right-click "Open in new tab" support.
- **2026-11-24**: Fixed site-wide client hydration on `127.0.0.1:3000` and upgraded Footer clickability:
  - Added `allowedDevOrigins: ["127.0.0.1", "localhost"]` in `next.config.ts` so Next.js 16 dev server no longer blocks `/_next/*` requests from `127.0.0.1` with `403 Forbidden`, restoring full React hydration and clickability for all FAQs, buttons, tabs, forms, and interactive controls.
  - Updated `app/components/SiteFooter.tsx` so all footer items are clickable with valid links (`Download Brochure` converted from `<p>` to `<a>`, `Maintenance` -> `/contact`, `Compare` -> `/properties`, `Privacy Policy` & `Terms` -> `/contact`, added `relative z-10` and `cursor-pointer`).
- **2026-11-24**: Added **Altura 2** (`Altura 2 at Waada`) under `Altura` in Projects dropdown and created its full detail page (`/properties/altura-2`):
  - Added `Altura 2` directly below `Altura` in `PROJECTS` and mapped `PROJECT_DETAIL_URL["altura-2"] = "/properties/altura-2"` in `app/data.ts`.
  - Added full `PROPERTY_DETAILS["altura-2"]` entry with identical Altura UI/layout, images, location map, specs (`Studio-2 Beds`, `745-1,252 sq ft`, `Apartment`, `Off-plan (Handover Q1 2029)`, `From AED 899,000`), Property Overview, 7 Key Features, 10/60/30 post-handover payment plan, 14 custom amenities (with `spa` and `lounge` icons added in `app/components/AmenityIcon.tsx`), 3 Floor Plans, complete Altura 2 SEO sections + straight-aligned Key Project Highlights table, and 8 project-specific FAQs.
- **2026-11-24**: Integrated n8n lead webhook across all website forms with dynamic page URL tracking:
  - Created server-side Next.js API route `app/api/lead/route.ts` forwarding validated lead payloads (`name`, `phone`, `email`, `source`, `sub_source`, `utm_campaign`, `campaign_url`, `project`, `developer`, `community`, `property_type`, `key_requirement`, `activity_description`) to the n8n webhook using `Authorization` header auth from `.env.local` (keeping credentials server-side and avoiding browser CORS issues).
  - Created shared client helper `app/lib/submitLead.ts` that automatically captures the exact current page URL (`window.location.href` -> `campaign_url`), UTM query parameters, and page/project context.
  - Wired `app/components/LeadForm.tsx` (used site-wide), `app/contact/page.tsx`, and `app/investment/page.tsx` to `/api/lead` with loading states and error handling.
  - Added `.env*.local` to `.gitignore` and verified end-to-end delivery with test lead `testhussain`.
- **2026-11-24**: Added **Raiha Villas** under `Raiha` in Projects dropdown and created its full detail page (`/properties/raiha-villas`):
  - Added `Raiha Villas` directly below `Raiha` in `PROJECTS` and mapped `PROJECT_DETAIL_URL["raiha-villas"] = "/properties/raiha-villas"` in `app/data.ts`.
  - Added full `PROPERTY_DETAILS["raiha-villas"]` entry with matching UI/layout, villa images, specs (`4-6 Beds`, `3,638-5,053 sq ft`, `Villa`, `Off-plan (Handover Q4 2028)`, `From AED 3,900,000`), Property Overview, 6 Key Features, 10/60/30 Raiha Payment Plan, 11 custom amenities (added `basketball`, `football`, `cycling`, `business` icons in `app/components/AmenityIcon.tsx`), 2 Villa Floor Plans (4 Bed & 6 Bed), complete Raiha Villas SEO content + straight-aligned Key Project Highlights table, and 8 project-specific FAQs.
- **2026-11-24**: Updated **Cascada at Waada** (`/properties/cascada`) content across `app/data.ts` and `app/properties/[slug]/PropertyDetailClient.tsx`:
  - Updated specs (`1-3 Beds`, `760-2,812 sq ft`, `Apartment`, `Off-plan (Handover Q4 2028)`, `From AED 872,000`), Property Overview, 7 Key Features, 10/60/30 Cascada Payment Plan, 11 custom amenities, and 3 Floor Plans (`1 Bed` 760 sq ft / 872K AED, `2 Beds` 1,084-1,753 sq ft / 1.2M AED, `3 Beds` 1,534-2,812 sq ft / 1.7M AED).
  - Added complete Cascada SEO sections, 10-row Key Project Highlights table (with Number of Floors: 16 and Ownership: Freehold), Nearby Landmarks with drive times, and 9 Cascada-specific FAQs.
- **2026-11-24**: Added **Cascada 2** (`Cascada 2 at Waada`) under `Cascada` in Projects dropdown and created its full detail page (`/properties/cascada-2`):
  - Added `Cascada 2` directly below `Cascada` in `PROJECTS` and mapped `PROJECT_DETAIL_URL["cascada-2"] = "/properties/cascada-2"` in `app/data.ts`.
  - Added full `PROPERTY_DETAILS["cascada-2"]` entry with matching Cascada UI/layout, specs (`1-3 Beds`, `760-2,813 sq ft`, `Apartment`, `Off-plan (Handover Q4 2028)`, `From AED 872,000`), Property Overview, 7 Key Features, 10/60/30 post-handover over 24 months payment plan, 14 custom amenities, 3 Floor Plans, complete Cascada 2 SEO sections + straight-aligned Key Project Highlights table, and 8 project-specific FAQs.
- **2026-11-24**: Updated **Rayhan 1 at Waada** (`/properties/rayhan`) content across `app/data.ts` and `app/properties/[slug]/PropertyDetailClient.tsx`:
  - Updated specs (`3-4 Beds`, `2,731-2,943 sq ft`, `Townhouse`, `Off-plan (Handover Q4 2028)`, `From AED 2,700,000`), Property Overview, 7 Key Features, 10/60/30 Rayhan 1 Payment Plan, 8 custom amenities, and 2 Townhouse Floor Plans (`3 Beds` 2,731 sq ft / From AED 2.7M, `4 Beds` 2,934-2,943 sq ft / Update soon).
  - Added complete Rayhan 1 SEO sections, 8-row Key Project Highlights table, 5 Nearby Landmarks, and 8 Rayhan 1-specific FAQs.
- **2026-11-24**: Updated **Raiha Villas at Waada** (`/properties/raiha`) content across `app/data.ts` and `app/properties/[slug]/PropertyDetailClient.tsx`:
  - Updated specs (`4-6 Beds`, `3,638-5,053 sq ft`, `Villa`, `Off-plan (Handover Q4 2028)`, `From AED 3,900,000`), Property Overview, 6 Key Features, 10/60/30 Raiha Payment Plan, 11 custom amenities, and 2 Villa Floor Plans (`4 Bed` From 3,638 sq ft / From AED 3.9M, `6 Bed` Up to 5,053 sq ft / Update soon).
  - Added complete Raiha Villas at Waada SEO sections, 9-row Key Project Highlights table (with `Ownership: Freehold`), 7 Nearby Landmarks, and 9 project-specific FAQs.
- **2026-11-24**: Created **Waada** (`/properties/waada`) detail page and added `Waada` to Projects dropdown:
  - Added `Waada` right below `Waada — Master Community` in `PROJECTS` and mapped `PROJECT_DETAIL_URL["waada-project"] = "/properties/waada"` in `app/data.ts`.
  - Added full `PROPERTY_DETAILS["waada"]` entry with ditto UI, specs (`Studio-6 Beds`, `400-4,564 sq ft`, `Apartments, Townhouses and Villas`, `Off-plan (Handover Q4 2028)`, `From AED 500,000`), Property Overview, 7 Key Features, 4-stage `BT Properties Waada Payment Plan` (`10% / 55% / 5% / 30% post-handover over 24 months`), 14 custom amenities, 3 Floor Plans (Apartments, Townhouses, Villas), complete Waada SEO sections + straight-aligned Key Project Highlights table, and 10 Waada-specific FAQs.
- **2026-11-24**: Updated Property Overview specs grid in `app/properties/[slug]/PropertyDetailClient.tsx`:
  - Moved `Off-plan` label out of the Property Type cell and placed it directly above `Handover <date>` in the 4th column (`Off-plan` / `Handover Q4 2028`).
- **2026-11-24**: Created new **Dubai South — Community** page (`app/dubai-south-community/page.tsx` at `/dubai-south-community`) and restored original `/community` (`app/community/page.tsx`):
  - Restored `/community` back to its original content via git.
  - Created standalone `/dubai-south-community` using the same Community page UI with all new Dubai South content (Hero, `A Community Built for Living`, `About Dubai South` + 12 key facts, `Development Highlights`, `Home Types`, `Community Highlights`, `Why Dubai South?`, 12 dedicated Amenities & Facilities, full SEO guide with 9 styled tables, and 10 interactive FAQs).
  - Added `Dubai South — Community` to the Projects navbar dropdown (`PROJECTS` & `PROJECT_DETAIL_URL`) linking to `/dubai-south-community` and added page context tracking in `app/lib/submitLead.ts`.
- **2026-11-24**: Updated **About Us** page (`app/about/page.tsx` at `/about`) per SEO instructions:
  - Replaced existing FAQs with the 6 About Us FAQs in an independent 2-column accordion (`openFaqs: number[]`).
  - Removed the old generic SEO block (`Villas for sale in Bahria Town`, `Plots for sale in Bahria Town`, `Luxury amenities`, `Properties in Bahria Town Dubai`, `Apartments in Bahria Town Dubai`).
- **2026-11-24**: Created dedicated **Blog** page (`app/blog/page.tsx` at `/blog`) and updated top navbar `Blogs` link:
  - Updated `Blogs` link in `app/components/SiteHeader.tsx` (desktop & mobile) to point to `/blog`, while keeping footer `Insights` linked to `/insights` untouched.
  - Replaced FAQs on `/blog` with the 5 Dubai property market FAQs in a 2-column independent accordion and removed the old generic SEO block (`Villas for sale in Bahria Town` etc.).
- **2026-11-24**: Updated **Properties Listing** page (`app/properties/page.tsx` at `/properties`):
  - Replaced SEO content block with the complete `Properties for Sale in BT Dubai` content (Waada Master Community, Apartments, Townhouses, Villas, 70/30 Payment Plan, Amenities and Lifestyle, Why Choose Dubai South, Take the Next Step).
  - Replaced FAQs with the 5 BT Dubai Properties FAQs in an independent 2-column accordion (`openFaqs: number[]`).
- **2026-11-24**: Updated **Villas** listing page (`app/villas/page.tsx` & `app/components/TypeListingClient.tsx` at `/villas`):
  - Extended `TypeListingClient` with bullet-list support in SEO sections and custom per-page `faqs` in a 2-column independent accordion (`openFaqs: number[]`).
  - Replaced `/villas` SEO content with the complete `Villas for Sale in Waada Dubai South` content (10 sections covering Raiha Villas, 4BR Semi-Detached, 6BR Standalone, comparison, Dubai South location, amenities, 70/30 payment plan, buyer fit, and availability) and replaced FAQs with all 5 Villas FAQs.
- **2026-11-24**: Updated **Apartments** listing page (`app/apartments/page.tsx` at `/apartments`):
  - Replaced SEO content with the complete `Apartments for Sale in Waada Dubai South` content (9 sections covering Altura & Cascada towers, apartment types & sizes, flexible payment plans, delivery timeline, Why Dubai South, amenities, buyer fit, and Find the Right Apartment) and replaced FAQs with all 5 Apartments FAQs.
- **2026-11-24**: Updated **Townhouses** listing page (`app/townhouses/page.tsx` at `/townhouses`):
  - Replaced SEO content with the complete `Townhouses for Sale in Waada Dubai South` content (12 sections covering Rayhan 1, 3BR & 4BR layouts, Townhouse vs Villa, First Sale vs Resale, 10/60/30 payment plan, delivery timeline, Dubai South, amenities, buyer fit, and Find the Right Townhouse) and replaced FAQs with all 5 Townhouses FAQs.
- **2026-11-24**: Updated **Insights** page (`app/insights/page.tsx` at `/insights`, leaving `/blog` untouched):
  - Removed the old long generic SEO content block (`Villas for sale in Bahria Town`, `Plots for sale in Bahria Town`, `Luxury amenities`, `Properties in Bahria Town Dubai`, `Apartments in Bahria Town Dubai`).
  - Replaced FAQs with all 10 Market Insight & Updates FAQs in an independent 2-column accordion (`openFaqs: number[]`).
- **2026-11-24**: Updated **Investment** page (`app/investment/page.tsx` at `/investment`):
  - Replaced the long SEO content block with the complete 12-section `Investment in Waada Dubai South` content.
  - Replaced FAQs with all 5 Waada Investment FAQs in an independent 2-column accordion (`openFaqs: number[]`).
- **2026-11-24**: Added international country flag dropdown to the Phone Number field on the **Contact** page (`app/contact/page.tsx` at `/contact`) using `react-international-phone` with local SVG flags and visitor country auto-detection, leaving all other page content untouched.
- **2026-11-24**: Completely removed the **Raiha Villas** (`/properties/raiha-villas`) page from `app/data.ts` (`PROJECTS`, `PROJECT_DETAIL_URL`, `PROPERTY_DETAILS`) and `app/properties/[slug]/PropertyDetailClient.tsx`, keeping `/properties/raiha` untouched.
- **2026-11-24**: Replaced images on **Waada** (`/properties/waada`) and **Waada Phase 2** (`/properties/phase-2`) in `app/data.ts` using high-resolution renders from `public/BT/waada/` (`23.jpg`, `83.jpg`, `95.jpg`, `106.jpg`, `117.jpg`, `37.jpg`, `109.jpg`, `107.jpg`, `116.jpg` for Waada; `82.jpg`, `118.jpg`, `127.jpg`, `128.jpg`, `121.jpg`, `15.jpg` for Waada Phase 2).
- **2026-11-24**: Updated complete content, specs, 4-stage `10/55/5/30` payment plan, 12 amenities, Floor Plan (`4 Bed`, `3,606 sq ft`, `Ask for Price`), SEO section (with Key Project Highlights table), 8 FAQs, and all 7 dedicated renders from `public/BT/raima/` on **Raima at Waada** (`/properties/raima`) in `app/data.ts` and `app/properties/[slug]/PropertyDetailClient.tsx`.
- **2026-11-24**: Replaced all images on **Raiha Villas at Waada** (`/properties/raiha`) in `app/data.ts` using dedicated renders from `public/BT/raiha villas/` (`original (9).webp`, `original (2).webp`, `original.webp`, `original (3).webp`, `original (6).webp`, `original (5).webp`, `original (4).webp`, `original (10).webp`).
- **2026-11-24**: Replaced all images on **Rayhan 1 at Waada** (`/properties/rayhan`) in `app/data.ts` using dedicated renders from `public/BT/rayhan/` (`original (6).webp`, `original (5).webp`, `original (3).webp`, `original (4).webp`, `original (1).webp`, `original (7).webp`, `original.webp`, `original (8).webp`).
- **2026-11-24**: Replaced all images on **Cascada** (`/properties/cascada`) and **Cascada 2** (`/properties/cascada-2`) in `app/data.ts` using dedicated 4K renders from `public/BT/Cascada/` (`original (13).webp`, `original (1).webp`, `original (5).webp`, `original (2).webp`, `original.webp`, `original (4).webp`, `original (3).webp`).
- **2026-11-24**: Replaced all images on **Altura 2 at Waada** (`/properties/altura-2`) in `app/data.ts` using dedicated renders from `public/BT/altura 2/` (`original (12).webp`, `original (1).webp`, `original (3).webp`, `original (2).webp`, `original.webp`).
- **2026-11-24**: Replaced all 9 image slots on **Altura at Waada** (`/properties/altura`) in `app/data.ts` using unique dedicated renders from `public/BT/Altura/` (`original (2).webp`, `original (1).webp`, `original (10).webp`, `original (7).webp`, `original (6).webp`, `original (9).webp`, `original (5).webp`, `original (4).webp`, `original (11).webp`).
- **2026-11-24**: Replaced all dummy phone & WhatsApp numbers globally with `+971 52 447 4422` (`tel:+971524474422` / `https://wa.me/971524474422`) via shared helper `app/lib/contact.ts`, and wired every WhatsApp CTA (`SiteFooter`, Home, Contact, and `/villas` / `/apartments` / `/townhouses` property cards) to include the exact live page/detail URL under `https://bahria-town-dubai.vercel.app` (never localhost).
- **2026-11-24**: Implemented SSR JSON-LD structured data for SEO:
  - Added global `Organization` JSON-LD schema in `app/layout.tsx` (`Bahria Town Dubai`, `https://bahriatown-dubai.com/`, `https://bahriatown-dubai.com/images/logo.svg`).
  - Created reusable SSR component `app/components/FaqSchema.tsx` and added dynamic page-specific `FAQPage` JSON-LD schema to every page displaying visible FAQs (`/`, `/about`, `/blog`, `/community`, `/dubai-south-community`, `/insights`, `/insights/[slug]`, `/investment`, `/master-plan`, `/properties`, `/villas`, `/apartments`, `/townhouses`, and all `/properties/[slug]` pages), while excluding `/contact` which has no FAQ section.
- **2026-11-24**: Configured site favicon (`public/favicon.ico`) in `app/layout.tsx` `metadata.icons` (`icon`, `shortcut`, `apple`).
- **2026-11-24**: Fixed SSR `BailoutToCSRForNextDynamic` stack traces in `view-source` across the entire site by replacing `next/dynamic(..., { ssr: false })` with client `mounted` guards in `app/components/LeadForm.tsx` and `app/contact/page.tsx`, ensuring clean SSR HTML and valid Organization + FAQPage JSON-LD schemas on every route while preserving the interactive country flag phone input.
- **2026-11-24**: Added dynamic self-referencing canonical tags (`alternates.canonical`) via Next.js App Router Metadata API across every route using `metadataBase: new URL("https://bahria-town-dubai.vercel.app")` in `app/layout.tsx`, `generateMetadata` on dynamic `/properties/[slug]` and `/insights/[slug]` routes, `metadata` on `/villas`, `/apartments`, `/townhouses`, and route `layout.tsx` metadata files for client pages (clean production URLs without localhost or query params).
- **2026-11-24**: Created `app/lib/seo.ts` (`buildPageMetadata`) and added SEO `title`, `description`, `openGraph` (`og:title`, `og:description`, `og:url`, `og:site_name`, `og:image`), `twitter` card, and `canonical` metadata for 13 pages: `/properties/raiha`, `/properties/cascada`, `/properties/cascada-2`, `/properties/rayhan`, `/properties/altura`, `/properties/altura-2`, `/properties/raima`, `/properties/waada`, `/properties/phase-2`, `/apartments`, `/villas`, `/townhouses`, and `/about`.
- **2026-11-24**: Created dedicated **Privacy Policy** (`app/privacy-policy/page.tsx` at `/privacy-policy`) and **Terms & Conditions** (`app/terms-and-conditions/page.tsx` at `/terms-and-conditions`) pages with site Hero, generously spaced legal sections, canonical + OpenGraph metadata, and footer; wired links in `app/components/SiteFooter.tsx` and `app/components/LeadForm.tsx`.
- **2026-11-24**: Created **Prices** (`app/prices/page.tsx` at `/prices`) and **Payment Plan** (`app/payment-plan/page.tsx` at `/payment-plan`) pages using a matching layout (Hero, themed intro + responsive striped schedule/price chart + CTA button, placeholder long SEO content, `LeadForm`, and `SiteFooter`), added `@container` responsive table styles in `app/globals.css`, and linked both pages in `app/components/SiteFooter.tsx`.
- **2026-11-24**: Created dedicated **Why Invest** page (`app/why-invest/page.tsx` + `app/why-invest/layout.tsx` at `/why-invest`) with Hero, intro section, `A Trusted Global Brand` (Our Story) visual section, `Master-Planned Community with Modern Infrastructure` + full 7-section SEO content, 10 interactive FAQs + dynamic SSR `FAQPage` JSON-LD schema, canonical metadata, `LeadForm`, and `SiteFooter`; updated navbar `Why Invest` links (desktop & mobile) in `app/components/SiteHeader.tsx` to point to `/why-invest`.
- **2026-11-24**: Added mobile-only sticky bottom CTA bar (`app/components/MobileActionBar.tsx`, wired globally in `app/layout.tsx` with `md:hidden` and `max-md:pb-[74px]`): left `REGISTER NOW` button opens a native `<dialog>` callback modal (Full Name, E-mail, international Phone Number with country flag dropdown, wired to `submitLead()`), and right `WHATSAPP` button links to `+971 52 447 4422` with the exact live page URL (`https://bahria-town-dubai.vercel.app/<path>`).
- **2026-11-25**: Enabled international country flag dropdown across every phone input globally (`app/components/LeadForm.tsx`, `app/investment/page.tsx`, `app/contact/page.tsx`, `app/components/MobileActionBar.tsx`) with instant SSR flag preview + client `PhoneInput` hydration, and added LAN origins (`192.168.1.8`, `192.168.*.*`, `10.*.*.*`, `172.*.*.*`) to `allowedDevOrigins` in `next.config.ts` so client scripts and interactive flag dropdowns hydrate cleanly when browsing over local Wi-Fi/LAN IP.
- **2026-11-25**: Replaced the complete long SEO content block on **Why Invest** (`app/why-invest/page.tsx` at `/why-invest`) with the expanded 9-section copy (opening investment overview, `Strategic Location in Dubai South`, expanded `Master-Planned Community with Modern Infrastructure`, `Different Property Options`, `Potential for Long-Term Property Value Growth`, `Rental Income Opportunities in Dubai`, `Lifestyle Facilities`, `Investment Opportunities for Local and International Buyers`, `Why Choose Bahria Town Dubai`, and expanded `Find the Right Property in Bahria Town Dubai`) along with all 10 verified FAQs and dynamic `FAQPage` JSON-LD schema.
- **2026-11-25**: Updated `app/components/TypeListingClient.tsx` (`/apartments`, `/villas`, `/townhouses`): wired the sidebar **Get new listing alerts** button to open an interactive `<dialog>` lead modal (Full Name, Email, Phone Number with country flag dropdown, wired to `submitLead()`), and made the `Month Year` label (`November 2026` → `December 2026` → `January 2027`...) auto-update dynamically from the current date (`Asia/Dubai`).
- **2026-11-25**: Removed **Insights** link from footer (`app/components/SiteFooter.tsx`), deleted the `/insights` listing page (`app/insights/page.tsx` and `app/insights/layout.tsx`), and updated **Blog** (`app/blog/page.tsx`) with all 10 verified FAQs and dynamic `FAQPage` JSON-LD schema.
- **2026-11-25**: Updated property detail pages URL scheme from `/properties/[slug]` to `/project/[slug]` (`app/project/[slug]`), keeping `/properties` intact for the main listing page; updated `PROJECT_DETAIL_URL`, `CARD_DETAIL_URL`, navbar dropdown links in `app/components/SiteHeader.tsx`, contact & webhook helpers, and added permanent redirect in `next.config.ts`.
- **2026-11-25**: Created new property detail page at `/property-detail` (`app/property-detail/page.tsx` + `PropertyDetailClient.tsx` + `layout.tsx`) with light `SiteHeader`, breadcrumbs, property title & pricing, interactive 4K image gallery (main view + 4 thumbnail buttons with `+3 more` badge), side-by-side Apartment-style 3-card sidebar (`Be the first to hear about new properties` with `Get new listing alerts` `<dialog>` modal, `RECOMMENDED SEARCHES`, and `INVEST IN OFF PLAN`), and `SiteFooter`.
- **2026-11-25**: Added **Property details** specification section (8 specs: Listed 6 days ago, Property Type Villa, Bedrooms 4 Beds + Maid, Bathrooms 6 Baths, Plot size 3,014 ft², Price per ft² AED 581/ft², Furnishing Unfurnished, Available from 18 Nov 2026) directly beneath the gallery in `/property-detail`, styled in the website's Inria/Gold theme; configured the sidebar as `lg:sticky lg:top-8 self-start` within `items-start` grid so it smoothly sticks alongside all left-column sections during scroll.
- **2026-11-25**: Migrated the property detail page URL from `/property-detail` to **`/properties/studio-for-sale`** (`app/properties/studio-for-sale/page.tsx` + `StudioPropertyClient.tsx` + `layout.tsx`) with updated self-referencing canonical, 4K Altura studio gallery, Property details specs, sticky sidebar form, and added specific regex project redirects in `next.config.ts`.
- **2026-11-25**: Added the **Property Description** section (`Direct from the owner – special price, including`) below the Property Details card on `/properties/studio-for-sale` with eyebrow, calendar date, lead copy, dummy content paragraphs, and interactive **`See full description`** / **`See less description`** toggle button.
- **2026-11-25**: Added the **Amenities & Facilities** section (12 verified amenities with `AmenityIcon` line vector icons in gold badges: fitness center, yoga studio, infinity pool, water play zone, rooftop terrace, landscaped gardens, sports court, BBQ areas, children's play zone, 24/7 concierge security, smart parking, high-speed elevators) directly below the content section on `/properties/studio-for-sale`.
- **2026-11-25**: Deleted the `/why-invest` page (`app/why-invest`), updated navbar `Why Invest` links (desktop & mobile in `app/components/SiteHeader.tsx`) to point directly to `/investment`, and added permanent redirect in `next.config.ts` from `/why-invest` to `/investment`.
- **2026-11-25**: Migrated all 7 blog article detail pages from `/insights/[slug]` to **`/blog/[slug]`** (`app/blog/[slug]/page.tsx` + `BlogArticleClient.tsx`), completely removed the legacy `app/insights` directory, updated article links on `/blog` to `/blog/:slug`, and added permanent redirect in `next.config.ts` from `/insights/:slug` to `/blog/:slug`.

