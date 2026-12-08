'use client';

import Link from 'next/link';
import { ASSETS } from '@/constants/assets';

export default function ClosingCtaBand() {
  return (
    <section className="relative w-full min-h-[300px] sm:min-h-[360px] flex items-center justify-center overflow-hidden bg-[#1e140a] text-white px-6 py-14 sm:py-18">
      {/* Blurred Golden Marigold & Festive Light Background */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={ASSETS.gallery.haldi}
        alt="Warm festive celebration lights and marigold backdrop"
        loading="lazy"
        className="absolute inset-0 w-full h-full object-cover blur-[6px] scale-110 brightness-95"
      />
      {/* Warm Yellow/Gold Diwali-Light Glow + Contrast Scrim */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at center, rgba(238,209,133,0.22) 0%, rgba(28,18,10,0.68) 65%, rgba(22,39,29,0.88) 100%)',
        }}
      />

      <div className="relative z-10 max-w-2xl mx-auto text-center rounded-3xl bg-[#FDF8EC]/90 backdrop-blur-md border border-[#EED185]/60 px-7 sm:px-12 py-9 sm:py-11 space-y-4">
        <h2 className="font-display text-3xl sm:text-5xl lg:text-6xl font-bold text-[#541A55] leading-[1.08]">
          What are you celebrating?
        </h2>

        <p className="text-sm sm:text-base text-[#241A24]/85 max-w-xl mx-auto leading-relaxed">
          Pre-wedding rituals, royal mandaps, milestone birthdays, or intimate family gatherings across Lucknow — let&apos;s bring it to life.
        </p>

        <div className="pt-2">
          <Link
            href="/enquire"
            className="inline-flex items-center justify-center rounded-full bg-[#541A55] hover:bg-[#EED185] text-white hover:text-[#541A55] px-8 py-3 text-xs sm:text-sm font-semibold transition-colors shadow-sm"
          >
            Plan Event
          </Link>
        </div>
      </div>
    </section>
  );
}
