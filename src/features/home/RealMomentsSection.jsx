'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ASSETS } from '@/constants/assets';
import ReviewsWall from './ReviewsWall';

gsap.registerPlugin(ScrollTrigger);

const outerPhotos = [
  // Inner 3x3 ring (visible on mobile & desktop)
  { src: ASSETS.moments[0], alt: 'Lucknow celebration 1', align: 'items-end justify-end', x: '-103%', y: '-103%', desktopOnly: false },
  { src: ASSETS.moments[1], alt: 'Lucknow celebration 2', align: 'items-end justify-center', x: '0%', y: '-103%', desktopOnly: false },
  { src: ASSETS.moments[2], alt: 'Lucknow celebration 3', align: 'items-end justify-start', x: '103%', y: '-103%', desktopOnly: false },
  { src: ASSETS.moments[3], alt: 'Lucknow celebration 4', align: 'items-center justify-end', x: '-103%', y: '0%', desktopOnly: false },
  { src: ASSETS.moments[5], alt: 'Lucknow celebration 6', align: 'items-center justify-start', x: '103%', y: '0%', desktopOnly: false },
  { src: ASSETS.moments[6], alt: 'Lucknow celebration 7', align: 'items-start justify-end', x: '-103%', y: '103%', desktopOnly: false },
  { src: ASSETS.moments[7], alt: 'Lucknow celebration 8', align: 'items-start justify-center', x: '0%', y: '103%', desktopOnly: false },
  { src: ASSETS.moments[8], alt: 'Lucknow celebration 9', align: 'items-start justify-start', x: '103%', y: '103%', desktopOnly: false },

  // Outer left & right wings (fills full 5x3 desktop screen)
  { src: ASSETS.moments[9], alt: 'Lucknow celebration 10', align: 'items-end justify-end', x: '-206%', y: '-103%', desktopOnly: true },
  { src: ASSETS.moments[10], alt: 'Lucknow celebration 11', align: 'items-center justify-end', x: '-206%', y: '0%', desktopOnly: true },
  { src: ASSETS.moments[11], alt: 'Lucknow celebration 12', align: 'items-start justify-end', x: '-206%', y: '103%', desktopOnly: true },
  { src: ASSETS.gallery.arch, alt: 'North Indian mandap entrance', align: 'items-end justify-start', x: '206%', y: '-103%', desktopOnly: true },
  { src: ASSETS.gallery.lucknowSangeet, alt: 'Lucknow sangeet & mehendi lawn', align: 'items-center justify-start', x: '206%', y: '0%', desktopOnly: true },
  { src: ASSETS.gallery.sangeet, alt: 'Sangeet night stage', align: 'items-start justify-start', x: '206%', y: '103%', desktopOnly: true },
];

const centerPhoto = {
  src: ASSETS.moments[4],
  alt: 'Lucknow celebration 5',
};

export default function RealMomentsSection() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: '.utsav-3x3-stage',
          start: 'top 92%',
          end: 'center 52%',
          scrub: 0.35,
          invalidateOnRefresh: true,
        },
        defaults: { ease: 'none' },
      });

      tl.fromTo('.utsav-gal-center', { scale: 0.94 }, { scale: 1 }, 'spread');

      outerPhotos.forEach(({ x, y }, idx) => {
        tl.fromTo(
          `.utsav-gal-${idx}`,
          { x: '0%', y: '0%', scale: 0.85, opacity: 0.2 },
          { x, y, scale: 1, opacity: 1 },
          'spread'
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="w-full py-14 sm:py-20 border-t border-[#E4D9C5]"
    >
      <div className="px-5 sm:px-8 max-w-[1380px] mx-auto mb-6 sm:mb-8">
        <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#541A55] block mb-2">
          Real Moments
        </span>
        <h2 className="font-display text-3xl sm:text-5xl font-bold text-[#541A55]">
          Glimpses from{' '}
          <span>Lucknow celebrations</span>
        </h2>
      </div>

      {/* Full-Screen 5x3 (Desktop) / 3x3 (Mobile) Scroll-Expanding Raw Gallery */}
      <div className="utsav-3x3-stage flex w-full h-[360px] sm:h-[680px] lg:h-[760px] items-center justify-center overflow-hidden px-2">
        <div className="relative w-[30vw] sm:w-[19vw] h-[110px] sm:h-[210px] lg:h-[240px]">
          {outerPhotos.map((photo, idx) => (
            <div
              key={photo.alt}
              className={`utsav-gal-${idx} absolute inset-0 z-10 will-change-transform group ${
                photo.desktopOnly ? 'hidden sm:flex' : 'flex'
              } ${photo.align}`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={photo.src}
                alt={photo.alt}
                loading="lazy"
                className="max-w-full max-h-full w-auto h-auto object-contain transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </div>
          ))}

          {/* Center Photo */}
          <div className="utsav-gal-center relative z-20 h-full w-full will-change-transform group flex items-center justify-center">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={centerPhoto.src}
              alt={centerPhoto.alt}
              className="max-w-full max-h-full w-auto h-auto object-contain transition-transform duration-500 group-hover:scale-[1.03]"
            />
          </div>
        </div>
      </div>

      {/* 3-Column Pastel Reviews Wall */}
      <ReviewsWall />
    </section>
  );
}
