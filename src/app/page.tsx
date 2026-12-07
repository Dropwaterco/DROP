import React from 'react';
import { HOME_TITLE, HOME_DESCRIPTION, websiteSchema } from '@/shared/seo/site';
import type { Metadata } from 'next';
import HeroSection from '@/components/HeroSection';
import FeatureSplitSection from '@/components/FeatureSplitSection';
import VariantShowcase from '@/components/VariantShowcase';
import WhyDropSection from '@/components/WhyDropSection';
import WaitlistSection from '@/components/WaitlistSection';
import Footer from '@/components/Footer';
import MarqueeTicker from '@/components/MarqueeTicker';

export const metadata: Metadata = {
  title: { absolute: HOME_TITLE },
  description: HOME_DESCRIPTION,
  alternates: { canonical: '/' },
};

export default function Home() {
  return (
    <div className="bg-[#111111] min-h-screen font-sans selection:bg-[#C9A84C] selection:text-[#111111]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema).replace(/</g, '\\u003c') }}
      />
      <main className="relative z-10 bg-[#F9F9F9]">
        <HeroSection />
        <MarqueeTicker />
        <FeatureSplitSection />
        <VariantShowcase />
        <WhyDropSection />
        <WaitlistSection />
      </main>

      <Footer theme="default" />
    </div>
  );
}
