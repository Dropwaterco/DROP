'use client';

import React, { useEffect, useRef, useState } from 'react';
import HeroNavbar from '@/components/HeroNavbar';
import Footer from '@/components/Footer';
import Link from 'next/link';
import ScrollToTop from '@/components/ScrollToTop';

export default function SustainabilityClient() {
  const marqueeRef = useRef<HTMLDivElement>(null);
  const [isMarqueeVisible, setIsMarqueeVisible] = useState(false);

  useEffect(() => {
    if (!marqueeRef.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsMarqueeVisible(entry.isIntersecting);
      },
      { threshold: 0 }
    );
    observer.observe(marqueeRef.current);
    return () => observer.disconnect();
  }, []);
  return (
    <div className="sustainability-page w-full relative bg-[var(--color-cream)] text-black font-sans selection:bg-black selection:text-white antialiased overflow-hidden min-h-screen border-x-2 border-black">
      
      {/* Navbar using Olive/Dark palette for black text on light background */}
      <HeroNavbar activeIndex={4} />

      <main className="max-w-[1200px] mx-auto px-6 md:px-12 pt-32 pb-32 relative z-10">
        
        {/* Massive Headline */}
        <header className="py-20 text-center">
          <h1 className="text-[clamp(3rem,8vw,5rem)] font-black tracking-tighter uppercase leading-[0.85] mb-6 drop-shadow-[2px_2px_0px_var(--color-red)]">
            NO PLASTIC.<br />
            NO BULLSH*T.
          </h1>
          <p className="font-bold text-lg md:text-xl uppercase tracking-widest max-w-2xl mx-auto border-2 border-black p-3 bg-white shadow-[3px_3px_0px_black]">
            Luxury hydration that doesn&apos;t cost the earth.
          </p>
        </header>

        {/* Neo-brutalist Bento Grid — CSS hover instead of framer-motion */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-6 mt-8 relative z-10">
          
          {/* Card 1 */}
          <div 
            className="bg-[var(--color-mustard)] text-black p-6 md:p-8 border-2 border-black shadow-[5px_5px_0px_black] hover:shadow-[8px_8px_0px_black] hover:scale-[1.02] transition-all duration-300 flex flex-col justify-between cursor-default min-h-[280px] md:min-h-[320px]"
          >
            <h2 className="text-2xl md:text-3xl font-black uppercase tracking-tight mb-6">100% Recyclable</h2>
            <p className="text-base md:text-lg font-bold leading-relaxed">
              Plastic degrades. Aluminum endures. 75% of all aluminum ever produced is still in active use today. Choose the forever metal.
            </p>
          </div>
 
          {/* Card 2 */}
          <div 
            className="bg-[var(--color-red)] text-white p-6 md:p-8 border-2 border-black shadow-[5px_5px_0px_black] hover:shadow-[8px_8px_0px_black] hover:scale-[1.02] transition-all duration-300 flex flex-col justify-between cursor-default min-h-[280px] md:min-h-[320px]"
          >
            <h2 className="text-2xl md:text-3xl font-black uppercase tracking-tight mb-6 text-black drop-shadow-[1px_1px_0px_white]">Low Carbon Loop</h2>
            <p className="text-base md:text-lg font-bold leading-relaxed">
              Aluminum chills faster and weighs less. This means drastically fewer emissions during transport and refrigeration. Tight, localized, efficient.
            </p>
          </div>
 
          {/* Card 3 */}
          <div className="bg-blue-600 text-white p-6 md:p-8 border-2 border-black shadow-[5px_5px_0px_black] hover:-translate-y-2 hover:shadow-[8px_8px_0px_black] transition-all duration-300 flex flex-col justify-between min-h-[280px] md:min-h-[320px]">
            <h2 className="text-2xl md:text-3xl font-black uppercase tracking-tight mb-6">Ethical Sourcing</h2>
            <p className="text-base md:text-lg font-bold leading-relaxed">
              We only take what the earth freely yields. We source exclusively from naturally replenishing springs. No draining basins. No habitat destruction.
            </p>
          </div>
 
          {/* Card 4 */}
          <div className="bg-black text-white p-6 md:p-8 border-2 border-black shadow-[5px_5px_0px_var(--color-red)] hover:-translate-y-2 hover:shadow-[8px_8px_0px_var(--color-red)] transition-all duration-300 flex flex-col justify-between min-h-[280px] md:min-h-[320px]">
            <h2 className="text-2xl md:text-3xl font-black uppercase tracking-tight mb-6">Take Action</h2>
            <p className="text-base md:text-lg font-bold leading-relaxed mb-6">
              By choosing Rawous, you are actively scaling production to drive down the cost of aluminum, helping phase out single-use plastics forever.
            </p>
            <Link 
              href="/#products"
              className="w-full bg-white text-black py-3 text-center font-black uppercase tracking-widest border-2 border-transparent hover:border-white hover:bg-black hover:text-white transition-colors text-base"
            >
              Shop The Cans
            </Link>
          </div>
 
        </div>

      </main>

      {/* Ticker Tape & Scoped Theme Variables */}
      <style dangerouslySetInnerHTML={{__html: `
        .sustainability-page {
          --color-cream: #F6F4EB;
          --color-red: #D32F2F;
          --color-mustard: #FBC02D;
          --color-dark: #1A1A1A;
        }
        @keyframes custom-marquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
        .animate-custom-marquee {
          animation: custom-marquee 20s linear infinite;
        }
      `}} />
      <div ref={marqueeRef} className="w-full overflow-hidden bg-transparent text-black py-4 border-y-2 border-black flex whitespace-nowrap">
        <div 
          className="animate-custom-marquee flex items-center gap-8 font-black uppercase tracking-widest text-base"
          style={{ animationPlayState: isMarqueeVisible ? 'running' : 'paused' }}
        >
           {/* First Set */}
           <span>★ DROP PLASTIC</span>
           <span>★ FOREVER METAL</span>
           <span>★ INFINITE RECYCLING</span>
           <span>★ ZERO COMPROMISE</span>
           <span>★ DROP PLASTIC</span>
           <span>★ FOREVER METAL</span>
           <span>★ INFINITE RECYCLING</span>
           <span>★ ZERO COMPROMISE</span>
           {/* Second Set (Duplicate for seamless loop) */}
           <span>★ DROP PLASTIC</span>
           <span>★ FOREVER METAL</span>
           <span>★ INFINITE RECYCLING</span>
           <span>★ ZERO COMPROMISE</span>
           <span>★ DROP PLASTIC</span>
           <span>★ FOREVER METAL</span>
           <span>★ INFINITE RECYCLING</span>
           <span>★ ZERO COMPROMISE</span>
        </div>
      </div>

      <Footer theme="default" />
      <ScrollToTop />
    </div>
  );
}
