'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ASSETS } from '@/constants/assets';

gsap.registerPlugin(ScrollTrigger);

export default function PlayreelSection() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: '.utsav-play-reel',
          pin: true,
          start: 'top top',
          end: '+=135%',
          scrub: 0.8,
          invalidateOnRefresh: true,
        },
      });

      tl.to('.utsav-reel-frame', {
        height: '100vh',
        width: '100vw',
        borderRadius: '0px',
        ease: 'none',
      }).to(
        '.utsav-reel-words',
        {
          gap: '1.25rem',
          ease: 'none',
        },
        0
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={sectionRef}>
      <section className="utsav-play-reel overflow-hidden relative w-full h-screen bg-[#16271D]">
        {/* Expanding Center Frame */}
        <div className="utsav-reel-frame w-52 sm:w-80 h-32 sm:h-48 rounded-2xl absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 overflow-hidden">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={ASSETS.hero.sangeetMandap}
            alt="Utsavaya celebration reel"
            className="h-full w-full object-cover brightness-75"
          />
          <div className="absolute inset-0 bg-[#16271D]/45" />
        </div>

        {/* Overlay Typography */}
        <div className="relative z-10 flex flex-col justify-between w-full h-full text-[#FDF8EC] py-16 sm:py-20 px-6">
          <div className="flex items-center justify-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#EED185]" />
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#EED185]">
              Celebrations in Motion
            </span>
          </div>

          <h2 className="utsav-reel-words w-full flex items-center justify-center gap-16 sm:gap-[30%] font-display font-bold">
            <span className="text-5xl sm:text-8xl lg:text-9xl">Utsavaya</span>
            <span className="text-5xl sm:text-8xl lg:text-9xl text-[#EED185]">Reel</span>
          </h2>

          <p className="text-center text-xs sm:text-sm text-[#FDF8EC]/80 max-w-md mx-auto leading-relaxed">
            Haldi courtyards, mirror-aisle pheras, candlelit sangeets, and joyful family gatherings across Lucknow.
          </p>
        </div>
      </section>
    </div>
  );
}
