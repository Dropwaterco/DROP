import React from 'react';
import { Metadata } from 'next';
import HeroNavbar from '@/components/HeroNavbar';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
  title: 'Contact Rawous & Partnership Enquiries',
  description: 'Contact Rawous for canned water partnerships in India. Enquire about still and functional water for cafés, gyms, hotels, offices and events.',
  alternates: {
    canonical: 'https://www.rawous.com/contact',
  },
  openGraph: {
    title: 'Contact Rawous | Canned Water Partnerships',
    description: 'Partner with Rawous. to bring premium recyclable canned water to your café, gym, hotel, or hospitality venue.',
    siteName: 'Rawous.',
    locale: 'en_IN',
    url: 'https://www.rawous.com/contact',
    type: 'website',
    images: ['/assets/new-can-2.png'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Contact Rawous | Canned Water Partnerships',
    description: 'Partner with Rawous. to bring premium recyclable canned water to your café, gym, hotel, or hospitality venue.',
    images: ['/assets/new-can-2.png'],
  },
};

export default function ContactPage() {
  return (
    <div className="bg-[#0F1112] min-h-screen text-white flex flex-col">
      <HeroNavbar activeIndex={2} /> {/* Black theme */}
      
      <main className="pt-24 md:pt-32 pb-12 flex-grow">
        <div className="max-w-4xl mx-auto px-5 sm:px-8 md:px-16 text-center mb-12">
          <h1 className="text-4xl md:text-6xl font-black tracking-tight mb-6 uppercase" style={{ fontFamily: '"Anton", "Bebas Neue", "Druk Condensed", Impact, sans-serif' }}>
            Elevate Your Space
          </h1>
          <p className="text-white/60 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            Plastic bottles don&apos;t belong in premium gyms, boutique hotels, or modern cafés. 
            Offer your guests a hydration experience that matches your brand&apos;s standards. 
            Zero plastic waste. 100% infinitely recyclable.
          </p>
        </div>
        
        <ContactSection />
      </main>
      
      <Footer />
    </div>
  );
}
