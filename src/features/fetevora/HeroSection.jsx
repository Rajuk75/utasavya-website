'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import PillButton from './PillButton';
import { EyebrowPill } from './SectionHeader';

const slides = [
  {
    src: '/assets/images/hero-wedding-mirror.jpg',
    alt: 'Open-sky Indian wedding mirror aisle and floral pillars',
    tag: 'OPEN-SKY MIRROR AISLE · FLORAL PANDAL',
  },
  {
    src: '/assets/images/arrival-arch.jpg',
    alt: 'Grand floral arch over reflective mirror water aisle',
    tag: 'FLORAL ARCHES · ROYAL ENTRANCES',
  },
  {
    src: '/assets/images/sangeet-night.jpg',
    alt: 'Candlelit Indian sangeet and reception pavilion',
    tag: 'SANGEET NIGHTS · ROYAL RECEPTIONS',
  },
  {
    src: '/assets/images/birthday-aangan.jpg',
    alt: 'Luxury garden courtyard celebration and milestone soirée',
    tag: 'COURTYARD SOIRÉES · MILESTONE BIRTHDAYS',
  },
];

export default function HeroSection() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActive((prev) => (prev + 1) % slides.length);
    }, 5200);
    return () => window.clearInterval(timer);
  }, []);

  const current = slides[active];

  return (
    <section className="w-full px-2.5 sm:px-4 pt-2 sm:pt-3 pb-10 sm:pb-14 bg-[#FCFDFB]">
      <div className="relative w-full rounded-[20px] sm:rounded-[28px] overflow-hidden min-h-[calc(100svh-86px)] flex flex-col justify-between p-6 sm:p-10 lg:p-14 bg-[#162219] text-white">
        {/* Auto-Playing Crossfade + Subtle Zoom Carousel */}
        <AnimatePresence mode="sync">
          <motion.img
            key={current.src}
            src={current.src}
            alt={current.alt}
            initial={{ opacity: 0, scale: 1.06 }}
            animate={{ opacity: 1, scale: 1.01 }}
            exit={{ opacity: 0 }}
            transition={{
              opacity: { duration: 1.1, ease: 'easeInOut' },
              scale: { duration: 5.5, ease: 'easeOut' },
            }}
            className="absolute inset-0 w-full h-full object-cover object-center will-change-transform"
          />
        </AnimatePresence>

        {/* Soft contrast scrim */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(22,34,25,0.62) 0%, rgba(22,34,25,0.30) 45%, rgba(22,34,25,0.82) 100%)',
          }}
        />

        {/* Top Eyebrow + Headline */}
        <div className="relative z-10 max-w-5xl space-y-5 sm:space-y-7 pt-1">
          <motion.div
            key={current.tag}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
          >
            <EyebrowPill dark>{current.tag}</EyebrowPill>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-[clamp(2.75rem,6.2vw,5.75rem)] font-bold tracking-tight leading-[1.02] uppercase"
          >
            YOUR STORY,
            <br />
            <span className="font-serif italic font-normal lowercase text-[#B8D982] tracking-normal">
              beautifully
            </span>
            <br />
            CELEBRATED.
          </motion.h1>
        </div>

        {/* Bottom Subtitle + Slide Dots + Dual CTAs */}
        <div className="relative z-10 flex flex-col md:flex-row md:items-end justify-between gap-6 pt-12">
          <div className="space-y-4">
            <p className="text-sm sm:text-base text-white/90 max-w-md leading-relaxed">
              Bespoke Indian weddings, open-sky mirror pandals, floral mandaps,
              and milestone celebrations across Udaipur, New Delhi, and Goa.
            </p>

            {/* Carousel Indicators */}
            <div className="flex items-center gap-2" role="tablist" aria-label="Hero slides">
              {slides.map((slide, idx) => (
                <button
                  key={slide.src}
                  type="button"
                  onClick={() => setActive(idx)}
                  aria-label={`Show slide ${idx + 1}`}
                  aria-selected={idx === active}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    idx === active
                      ? 'w-8 bg-[#B8D982]'
                      : 'w-2 bg-white/40 hover:bg-white/75'
                  }`}
                />
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <PillButton href="/enquire" variant="lime">
              Begin Your Journey
            </PillButton>
            <PillButton href="#services" variant="glass">
              Explore Our Services
            </PillButton>
          </div>
        </div>
      </div>
    </section>
  );
}
