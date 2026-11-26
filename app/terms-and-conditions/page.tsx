import type { Metadata } from "next";
import Image from "next/image";
import SiteHeader from "../components/SiteHeader";
import SiteFooter from "../components/SiteFooter";
import DisclaimerSection from "../components/DisclaimerSection";
import { buildPageMetadata } from "../lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Terms & Conditions | Terms of Service",
  description:
    "Review our Terms & Conditions covering account use, payments, intellectual property, and your responsibilities when using our website or services.",
  path: "/terms-and-conditions",
  image: "/images/orig-waada-community-pool.jpg",
});

export default function TermsAndConditionsPage() {
  return (
    <main className="bg-white text-ink">
      {/* ================================ HERO ================================ */}
      <header className="relative">
        <div className="absolute inset-0">
          <Image
            src="/images/orig-waada-community-pool.jpg"
            alt="Waada master community — Bahria Town Dubai"
            fill
            priority
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/35 to-black/45" />
        </div>

        <SiteHeader homePrefix="/" />

        <div className="relative z-10 mx-auto max-w-7xl px-4 pb-28 pt-20 sm:px-6">
          <h1 className="font-display text-[52px] leading-[1.05] text-white sm:text-[78px]">
            Terms &amp; Conditions
          </h1>
          <p className="mt-5 max-w-2xl text-[18px] leading-relaxed text-white/90">
            The rules, responsibilities, and guidelines that govern your use of bahriatown-dubai.com,
            our property listings, and consultancy services.
          </p>
        </div>
      </header>

      {/* ============================== CONTENT =============================== */}
      <section className="mx-auto max-w-5xl px-4 py-16 sm:px-6 sm:py-24">
        <div className="space-y-10 text-[15.5px] leading-[1.85] text-stone-600">
          <div className="space-y-4">
            <h2 className="font-display text-[28px] leading-snug text-gold-dark sm:text-[32px]">
              1. Acceptance of Terms
            </h2>
            <p>
              By accessing or using bahriatown-dubai.com (&ldquo;the Website&rdquo;), you agree to
              be bound by these Terms and Conditions and our{" "}
              <a
                href="/privacy-policy"
                className="font-medium text-gold-dark underline decoration-gold/50 underline-offset-2 hover:text-gold"
              >
                Privacy Policy
              </a>
              . If you do not agree, please stop using the Website.
            </p>
          </div>

          <div className="space-y-4 border-t border-stone-200 pt-10">
            <h2 className="font-display text-[28px] leading-snug text-gold-dark sm:text-[32px]">
              2. About This Website
            </h2>
            <p>
              This Website is operated by bahriatown-dubai (&ldquo;we&rdquo;, &ldquo;us&rdquo;,
              &ldquo;our&rdquo;). We provide general information and marketing content about real
              estate projects in Dubai, including apartments, townhouses, and villas.
            </p>
            <p>
              <strong className="font-semibold text-ink">Important:</strong> This is not the
              official website of Bahria Town, BT Properties, or any developer. We are an independent
              property marketing and consultancy platform. All developer names, project names, and
              logos mentioned belong to their respective owners and are used for informational
              purposes only.
            </p>
          </div>

          <div className="space-y-4 border-t border-stone-200 pt-10">
            <h2 className="font-display text-[28px] leading-snug text-gold-dark sm:text-[32px]">
              3. No Offer or Professional Advice
            </h2>
            <p>
              All content on this Website, including prices, payment plans, floor plans, sizes,
              specifications, amenities, and availability, is provided for general guidance only.
            </p>
            <p>Nothing on this Website is a formal offer, contract, or binding commitment.</p>
            <p>
              Nothing on this Website is financial, investment, legal, or tax advice. You should seek
              independent professional advice before making any property decision.
            </p>
            <p>
              Property investment carries risk. Returns, rental yields, and future values are not
              guaranteed.
            </p>
          </div>

          <div className="space-y-4 border-t border-stone-200 pt-10">
            <h2 className="font-display text-[28px] leading-snug text-gold-dark sm:text-[32px]">
              4. Accuracy of Information
            </h2>
            <p>We try to keep the information on this Website accurate and up to date. However:</p>
            <ul className="list-disc space-y-2.5 pl-6 marker:text-gold">
              <li>
                Prices, payment plans, availability, specifications, and project timelines may change
                at any time without prior notice, as they are controlled by developers.
              </li>
              <li>
                Images, renders, and videos are for illustration only and may differ from the final
                product.
              </li>
              <li>Distances, travel times, and area sizes are approximate.</li>
            </ul>
            <p>
              Please confirm all details directly with us and with the developer before making any
              decision.
            </p>
          </div>

          <div className="space-y-4 border-t border-stone-200 pt-10">
            <h2 className="font-display text-[28px] leading-snug text-gold-dark sm:text-[32px]">
              5. Enquiries, Bookings, and Transactions
            </h2>
            <p>
              Submitting an enquiry, appointment request, or form does not create a booking,
              reservation, or contract.
            </p>
            <p>
              Any property purchase is subject to the developer&rsquo;s own terms, the Sales and
              Purchase Agreement (SPA), and applicable Dubai laws and regulations, including Dubai
              Land Department (DLD) and RERA requirements.
            </p>
            <p>
              Payments should only be made through official developer escrow accounts or authorized
              channels as per Dubai regulations. We will never ask you to pay into a personal
              account.
            </p>
            <p>We are not responsible for delays, changes, or cancellations made by developers.</p>
          </div>

          <div className="space-y-4 border-t border-stone-200 pt-10">
            <h2 className="font-display text-[28px] leading-snug text-gold-dark sm:text-[32px]">
              6. User Responsibilities
            </h2>
            <p>When using this Website, you agree to:</p>
            <ul className="list-disc space-y-2.5 pl-6 marker:text-gold">
              <li>Provide accurate and truthful information in forms and enquiries</li>
              <li>Not use the Website for any unlawful, fraudulent, or harmful purpose</li>
              <li>
                Not attempt to hack, disrupt, or gain unauthorized access to the Website or its
                systems
              </li>
              <li>
                Not copy, scrape, or reproduce Website content for commercial use without our
                written permission
              </li>
              <li>
                Not send spam or misleading information through our forms or contact channels
              </li>
            </ul>
          </div>

          <div className="space-y-4 border-t border-stone-200 pt-10">
            <h2 className="font-display text-[28px] leading-snug text-gold-dark sm:text-[32px]">
              7. Intellectual Property
            </h2>
            <p>
              All content on this Website, including text, graphics, design, logos, and layout, is
              owned by or licensed to us, unless stated otherwise. Developer names, logos, and
              project materials belong to their respective owners. You may not copy, modify,
              distribute, or republish any content without prior written permission.
            </p>
          </div>

          <div className="space-y-4 border-t border-stone-200 pt-10">
            <h2 className="font-display text-[28px] leading-snug text-gold-dark sm:text-[32px]">
              8. Communications and Marketing
            </h2>
            <p>
              By submitting your contact details, you agree that we, and our partner brokers or
              developers, may contact you by phone, WhatsApp, SMS, or email about your enquiry and
              related properties. You can opt out of marketing communications at any time by
              contacting us.
            </p>
          </div>

          <div className="space-y-4 border-t border-stone-200 pt-10">
            <h2 className="font-display text-[28px] leading-snug text-gold-dark sm:text-[32px]">
              9. Third-Party Links and Services
            </h2>
            <p>
              The Website may link to third-party websites, developers, or tools. We do not control
              and are not responsible for their content, accuracy, or practices. Visiting those
              links is at your own risk.
            </p>
          </div>

          <div className="space-y-4 border-t border-stone-200 pt-10">
            <h2 className="font-display text-[28px] leading-snug text-gold-dark sm:text-[32px]">
              10. Limitation of Liability
            </h2>
            <p>To the maximum extent permitted by law:</p>
            <ul className="list-disc space-y-2.5 pl-6 marker:text-gold">
              <li>
                The Website and its content are provided &ldquo;as is&rdquo; and &ldquo;as
                available&rdquo;, without warranties of any kind.
              </li>
              <li>
                We are not liable for any direct, indirect, incidental, or consequential loss or
                damage arising from your use of the Website or reliance on its content, including
                financial loss, loss of profit, or loss of opportunity.
              </li>
              <li>
                We do not guarantee that the Website will always be available, error-free, or free
                from viruses or other harmful components.
              </li>
            </ul>
          </div>

          <div className="space-y-4 border-t border-stone-200 pt-10">
            <h2 className="font-display text-[28px] leading-snug text-gold-dark sm:text-[32px]">
              11. Indemnity
            </h2>
            <p>
              You agree to indemnify and hold us harmless from any claims, losses, or expenses
              arising from your misuse of the Website or your breach of these Terms.
            </p>
          </div>

          <div className="space-y-4 border-t border-stone-200 pt-10">
            <h2 className="font-display text-[28px] leading-snug text-gold-dark sm:text-[32px]">
              12. Privacy
            </h2>
            <p>
              Your use of the Website is also governed by our{" "}
              <a
                href="/privacy-policy"
                className="font-medium text-gold-dark underline decoration-gold/50 underline-offset-2 hover:text-gold"
              >
                Privacy Policy
              </a>
              , which explains how we collect and use your personal data.
            </p>
          </div>

          <div className="space-y-4 border-t border-stone-200 pt-10">
            <h2 className="font-display text-[28px] leading-snug text-gold-dark sm:text-[32px]">
              13. Changes to the Website and Terms
            </h2>
            <p>
              We may modify, suspend, or discontinue any part of the Website at any time. We may also
              update these Terms and Conditions from time to time. Changes take effect once posted on
              this page. Continued use of the Website means you accept the updated Terms.
            </p>
          </div>

          <div className="space-y-4 border-t border-stone-200 pt-10">
            <h2 className="font-display text-[28px] leading-snug text-gold-dark sm:text-[32px]">
              14. Governing Law and Jurisdiction
            </h2>
            <p>
              These Terms are governed by the laws of the Emirate of Dubai and the federal laws of
              the United Arab Emirates. Any dispute arising from these Terms or your use of the
              Website will be subject to the exclusive jurisdiction of the courts of Dubai, UAE.
            </p>
          </div>

          <div className="space-y-4 border-t border-stone-200 pt-10">
            <h2 className="font-display text-[28px] leading-snug text-gold-dark sm:text-[32px]">
              15. Contact Us
            </h2>
            <p>
              For any questions about these Terms and Conditions,{" "}
              <a
                href="/contact"
                className="font-medium text-gold-dark underline decoration-gold/50 underline-offset-2 hover:text-gold"
              >
                contact us
              </a>
              .
            </p>
          </div>
        </div>
      </section>

      {/* =============================== FOOTER =============================== */}
      <DisclaimerSection />
      <SiteFooter />
    </main>
  );
}
