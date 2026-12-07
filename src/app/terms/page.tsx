import { Metadata } from 'next';
import Link from 'next/link';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
  title: 'Terms of Service',
  description: 'Terms of Service for Rawous. — the rules governing your use of our website and services.',
  alternates: {
    canonical: '/terms',
  },
};

export default function TermsPage() {
  return (
    <main className="bg-[#0F1112] min-h-screen text-white">
      <div className="max-w-3xl mx-auto px-8 py-24 md:py-32">
        {/* Back link */}
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-white/40 hover:text-white text-xs font-bold tracking-[0.2em] uppercase mb-12 transition-colors"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <line x1="19" y1="12" x2="5" y2="12" />
            <polyline points="12 19 5 12 12 5" />
          </svg>
          Back to Home
        </Link>

        <h1
          className="text-white mb-4"
          style={{
            fontFamily: '"Anton", "Bebas Neue", "Druk Condensed", Impact, sans-serif',
            fontSize: 'clamp(2rem, 5vw, 3.5rem)',
            fontWeight: 900,
            lineHeight: 1,
          }}
        >
          Terms of Service
        </h1>
        <p className="text-white/40 text-sm font-medium mb-12">
          Last updated: 7 December 2026
        </p>

        <div className="prose prose-invert prose-sm max-w-none space-y-8 text-white/70 leading-relaxed">
          <section>
            <h2 className="text-white text-lg font-black uppercase tracking-wider mb-3">1. Acceptance of Terms</h2>
            <p>
              By accessing and using the Rawous. website (rawous.com), you agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use our website.
            </p>
          </section>

          <section>
            <h2 className="text-white text-lg font-black uppercase tracking-wider mb-3">2. Description of Service</h2>
            <p>
              Rawous. is a premium canned water brand. Our website provides information about our products, lets individuals join our launch waitlist, and lets businesses submit wholesale enquiries through the forms below the product section. You do not need to create an account to browse our products or submit either form. Rawous. has not yet launched commercially; all product references are pre-launch.
            </p>
          </section>

          <section id="product-design" className="scroll-mt-24 rounded-2xl border border-[#C9A84C]/30 bg-[#C9A84C]/5 p-6">
            <h2 className="text-white text-lg font-black uppercase tracking-wider mb-3">Product Design and Brand Transition</h2>
            <p>
              We are transitioning our brand from DROP to Rawous and redesigning our product packaging. Images, videos, renders, and other previews on this website may still show DROP-branded cans or earlier product designs. These previews are illustrative and do not represent the final Rawous-branded product or packaging that will be commercially released.
            </p>
            <p className="mt-3">
              The products shown under the DROP name are not the final designs intended for commercial sale. Final Rawous branding, artwork, packaging, and product details will be confirmed before commercial release. Please refer to the final product information made available at launch before making a purchase decision.
            </p>
          </section>

          <section>
            <h2 className="text-white text-lg font-black uppercase tracking-wider mb-3">3. Information You Provide Through Our Forms</h2>
            <p>
              Both forms are voluntary. The individual waitlist form collects your name and email address, with optional fields for your city and where you would drink Rawous. We use these details to manage your registration and contact you about the product launch. You can ask to leave the waitlist by emailing{' '}
              <a href="mailto:contactus@rawous.com" className="text-[#C9A84C] hover:underline">contactus@rawous.com</a>.
            </p>
            <p className="mt-3">
              Submitting a business enquiry through the form below the product section is voluntary. The form asks for your business name, contact name, work email address, and business type. You may also provide a phone number and estimated monthly volume. Please provide accurate information and only contact details you are authorised to share.
            </p>
            <p className="mt-3">
              We use the information submitted with your business enquiry to respond to your request, discuss wholesale requirements, and follow up on that enquiry. For details about how information is handled, please read our{' '}
              <Link href="/privacy" className="text-[#C9A84C] hover:underline">Privacy Policy</Link>.
            </p>
          </section>

          <section>
            <h2 className="text-white text-lg font-black uppercase tracking-wider mb-3">4. Enquiries and Product Availability</h2>
            <p>
              Joining the waitlist or submitting a business enquiry does not constitute a purchase, confirmed order, or binding supply agreement, and does not guarantee product availability. Product details, pricing, availability, and launch timelines may change. Any business order or supply arrangement must be agreed separately with Rawous.
            </p>
          </section>

          <section>
            <h2 className="text-white text-lg font-black uppercase tracking-wider mb-3">5. Intellectual Property</h2>
            <p>
              All content on this website — including text, graphics, logos, images, and software — is the property of Rawous. and is protected by intellectual property laws. You may not reproduce, distribute, or create derivative works without our written consent.
            </p>
          </section>

          <section id="trademark-verification" className="scroll-mt-24 rounded-2xl border border-[#C9A84C]/30 bg-[#C9A84C]/5 p-6">
            <h2 className="text-white text-lg font-black uppercase tracking-wider mb-3">Rawous™ Trademark Application and Verification</h2>
            <p>
              Rawous™ is our brand name. For verification of our trademark application, search application number{' '}
              <strong className="text-white">8152748</strong> on the official IP India website. The supporting Trade Marks Registry receipt records a TM-A application in{' '}
              <strong className="text-white">Class 32</strong>, filed on{' '}
              <strong className="text-white">30 November 2026</strong>, with{' '}
              <strong className="text-white">Sujal Vaiju Patil</strong> named as proprietor.
            </p>
            <p className="mt-3">
              The document below is a filing and payment receipt, not a trademark registration certificate. It does not display the mark name or confirm that registration has been granted. Please check the official registry record for the mark details and latest application status.
            </p>
            <div className="mt-4 flex flex-col items-start gap-3">
              <a
                href="https://www.ipindia.gov.in/pages/trade-marks/track/application-status"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#C9A84C] underline underline-offset-4 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C9A84C]"
              >
                Verify application 8152748 on IPIndia.gov.in (opens in a new tab)
              </a>
              <a
                href="/documents/rawous-trademark-application-receipt.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#C9A84C] underline underline-offset-4 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C9A84C]"
              >
                View the trademark application receipt (PDF, opens in a new tab)
              </a>
            </div>
          </section>

          <section>
            <h2 className="text-white text-lg font-black uppercase tracking-wider mb-3">6. Limitation of Liability</h2>
            <p>
              Rawous. provides this website on an &quot;as is&quot; basis. We make no warranties, expressed or implied, regarding the accuracy or completeness of the content. To the maximum extent permitted by law, Rawous. shall not be liable for any indirect, incidental, or consequential damages arising from your use of this website.
            </p>
          </section>

          <section>
            <h2 className="text-white text-lg font-black uppercase tracking-wider mb-3">7. Governing Law</h2>
            <p>
              These Terms shall be governed by and construed in accordance with the laws of India. Any disputes arising from these terms shall be subject to the exclusive jurisdiction of the courts in Mumbai, Maharashtra.
            </p>
          </section>

          <section>
            <h2 className="text-white text-lg font-black uppercase tracking-wider mb-3">8. Changes to Terms</h2>
            <p>
              We reserve the right to modify these Terms of Service at any time. Changes will be posted on this page with an updated revision date. Continued use of the website after changes constitutes acceptance of the modified terms.
            </p>
          </section>

          <section>
            <h2 className="text-white text-lg font-black uppercase tracking-wider mb-3">9. Contact</h2>
            <p>
              For questions about these Terms, contact us at{' '}
              <a href="mailto:contactus@rawous.com" className="text-[#C9A84C] hover:underline">contactus@rawous.com</a>.
            </p>
          </section>
        </div>
      </div>
      <Footer />
    </main>
  );
}
