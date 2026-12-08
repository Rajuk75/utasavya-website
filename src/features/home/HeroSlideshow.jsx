'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import { heroSlides } from '@/constants/utsavya';

export default function HeroSlideshow() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActive((prev) => (prev + 1) % heroSlides.length);
    }, 4500);
    return () => window.clearInterval(timer);
  }, []);

  const current = heroSlides[active];

  return (
    <section className="relative w-full min-h-[calc(100svh-74px)] overflow-hidden bg-[#16271D] text-white flex flex-col justify-between">
      {/* Slow Crossfade Slideshow */}
      <AnimatePresence mode="sync">
        <motion.img
          key={current.id}
          src={current.image}
          alt={current.eyebrow}
          initial={{ opacity: 0, scale: 1.04 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{
            opacity: { duration: 1.1, ease: 'easeInOut' },
            scale: { duration: 5, ease: 'easeOut' },
          }}
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
      </AnimatePresence>

      {/* Dark Gradient over the left side so text stays crisp & readable */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(90deg, rgba(22,39,29,0.82) 0%, rgba(22,39,29,0.52) 52%, rgba(22,39,29,0.14) 100%)',
        }}
      />

      {/* Top Spacer */}
      <div className="h-8 shrink-0" />

      {/* Left-Aligned 2-Line Serif Headline + 1 Short Line + Dual CTAs */}
      <div className="relative z-10 w-full max-w-[1380px] mx-auto px-6 sm:px-10 py-12 my-auto">
        <div className="max-w-2xl space-y-5">
          <motion.h1
            key={current.line1}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-4xl sm:text-6xl lg:text-[4.75rem] font-bold tracking-tight leading-[1.06] text-white"
          >
            {current.line1}
            <br />
            <span className="text-[#EED185]">
              {current.line2}
            </span>
          </motion.h1>

          <p className="text-sm sm:text-lg text-white/90 leading-relaxed max-w-lg">
            {current.subtitle}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Link
              href="/catalogue"
              className="inline-flex items-center justify-center rounded-full bg-[#541A55] hover:bg-[#EED185] text-white hover:text-[#541A55] px-5 py-2.5 text-xs sm:text-sm font-semibold transition-colors shadow-md"
            >
              Celebrations
            </Link>
            <Link
              href="/packages"
              className="inline-flex items-center justify-center rounded-full bg-[#FDF8EC]/15 hover:bg-[#541A55] backdrop-blur-md border border-white/35 hover:border-[#541A55] text-white px-5 py-2.5 text-xs sm:text-sm font-semibold transition-colors"
            >
              Packages
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom Bar: Slide Progress Bars + Slow Scroll-Down Hint */}
      <div className="relative z-10 w-full max-w-[1380px] mx-auto px-6 sm:px-10 pb-7 flex items-center justify-between gap-4">
        <div
          className="flex items-center gap-2"
          role="tablist"
          aria-label="Hero slide progress"
        >
          {heroSlides.map((slide, idx) => (
            <button
              key={slide.id}
              type="button"
              onClick={() => setActive(idx)}
              aria-label={`Slide ${idx + 1}: ${slide.eyebrow}`}
              aria-selected={idx === active}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                idx === active
                  ? 'w-10 bg-[#EED185]'
                  : 'w-4 bg-white/35 hover:bg-white/65'
              }`}
            />
          ))}
        </div>

        <a
          href="#countdown"
          className="text-xs font-semibold tracking-wider text-white/80 hover:text-[#EED185] transition-colors"
        >
          Scroll
        </a>
      </div>
    </section>
  );
}
