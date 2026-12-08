'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ASSETS } from '@/constants/assets';
import { realMomentsStrip } from '@/constants/utsavya';
import ReviewsWall from './ReviewsWall';

gsap.registerPlugin(ScrollTrigger);

const outerPhotos = [
  { src: realMomentsStrip[0].src, alt: realMomentsStrip[0].alt },
  { src: realMomentsStrip[2].src, alt: realMomentsStrip[2].alt },
  { src: realMomentsStrip[3].src, alt: realMomentsStrip[3].alt },
  { src: realMomentsStrip[4].src, alt: realMomentsStrip[4].alt },
  { src: realMomentsStrip[5].src, alt: realMomentsStrip[5].alt },
  { src: realMomentsStrip[6].src, alt: realMomentsStrip[6].alt },
  { src: ASSETS.gallery.arch, alt: 'Floral mirror arrival arch' },
  { src: ASSETS.gallery.mandapHall, alt: 'Royal reception mandap hall' },
];

const centerPhoto = {
  src: realMomentsStrip[1].src,
  alt: realMomentsStrip[1].alt,
};

export default function RealMomentsSection() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const targets = [
        { sel: '.utsav-gal-0', x: '-105%', y: '-105%' },
        { sel: '.utsav-gal-1', x: '0%', y: '-105%' },
        { sel: '.utsav-gal-2', x: '105%', y: '-105%' },
        { sel: '.utsav-gal-3', x: '-105%', y: '0%' },
        { sel: '.utsav-gal-4', x: '105%', y: '0%' },
        { sel: '.utsav-gal-5', x: '-105%', y: '105%' },
        { sel: '.utsav-gal-6', x: '0%', y: '105%' },
        { sel: '.utsav-gal-7', x: '105%', y: '105%' },
      ];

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

      targets.forEach(({ sel, x, y }) => {
        tl.fromTo(
          sel,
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

      {/* Full-Screen 3x3 Scroll-Expanding Photo Gallery (Desktop + Mobile) */}
      <div className="utsav-3x3-stage flex w-full h-[390px] sm:h-[780px] lg:h-[870px] items-center justify-center overflow-hidden px-2 sm:px-4">
        <div className="relative w-[30vw] h-[112px] sm:h-[235px] lg:h-[265px]">
          {outerPhotos.map((photo, idx) => (
            <div
              key={photo.alt}
              className={`utsav-gal-${idx} absolute inset-0 rounded-xl sm:rounded-2xl overflow-hidden bg-[#F4EBDA] z-10 will-change-transform group`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={photo.src}
                alt={photo.alt}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="hidden sm:flex absolute inset-0 bg-gradient-to-t from-[#16271D]/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 items-end p-3.5">
                <span className="text-xs font-medium text-white">{photo.alt}</span>
              </div>
            </div>
          ))}

          {/* Center Photo */}
          <div className="utsav-gal-center relative z-20 h-full w-full rounded-xl sm:rounded-2xl overflow-hidden bg-[#16271D] will-change-transform group">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={centerPhoto.src}
              alt={centerPhoto.alt}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="hidden sm:flex absolute inset-0 bg-gradient-to-t from-[#16271D]/75 via-transparent to-transparent items-end p-4">
              <span className="text-xs font-semibold text-[#FDF8EC]">
                {centerPhoto.alt}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* 3-Column Pastel Reviews Wall */}
      <ReviewsWall />
    </section>
  );
}
