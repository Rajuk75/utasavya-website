'use client';

import { useState } from 'react';
import { ASSETS } from '@/constants/assets';
import { aboutNumbers } from '@/constants/utsavya';

const highlights = [
  {
    title: 'Pre-Wedding, Post-Wedding & Birthdays',
    desc: 'Turning your pre-wedding, post-wedding, and birthday celebrations into unforgettable experiences tailored to your family.',
    photo: ASSETS.gallery.haldi,
  },
  {
    title: 'Beautiful Decor & Lively Entertainment',
    desc: 'While we leave the cooking to the experts, we specialize in crafting beautiful decor, lively entertainment, and heartfelt personal touches.',
    photo: ASSETS.gallery.sangeet,
  },
  {
    title: 'Every Detail, Stress-Free',
    desc: 'From bespoke decorations to personalized return gifts, mehndi designs, and pooja essentials, we ensure every detail is just right so you cherish every moment without the stress.',
    photo: ASSETS.gallery.courtyard,
  },
];

export default function AboutInteractiveSection() {
  const [activeIdx, setActiveIdx] = useState(2);

  return (
    <section className="py-12 sm:py-20 px-5 sm:px-8 max-w-[1380px] mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Left Column: Eyebrow + Five Years Heading + Intro + 3 Stacked Cards */}
        <div className="lg:col-span-5 space-y-5">
          <div>
            <span className="inline-flex items-center gap-2 text-xs font-bold text-[#541A55] mb-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#541A55]" />
              <span>About Utsavya · Lucknow</span>
            </span>
            <h1 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold text-[#541A55] leading-[1.1]">
              Five Years of
              <br />
              Memorable Celebrations.
            </h1>
            <p className="text-xs sm:text-sm text-[#665B63] leading-relaxed mt-3">
              Welcome to Utsavya. For the past five years, we&apos;ve been devoted to making your special moments truly memorable.
            </p>
          </div>

          <div className="space-y-3 pt-1">
            {highlights.map((item, idx) => {
              const isOpen = activeIdx === idx;
              return (
                <button
                  key={item.title}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  className={`w-full text-left rounded-2xl px-5 py-4 transition-colors border ${
                    isOpen
                      ? 'bg-[#F4EBDA] border-[#EED185]'
                      : 'bg-[#F4EBDA]/60 border-transparent hover:bg-[#F4EBDA]'
                  }`}
                >
                  <div className="font-display text-base sm:text-lg font-bold text-[#541A55]">
                    {item.title}
                  </div>
                  {isOpen && (
                    <p className="text-xs sm:text-sm text-[#665B63] leading-relaxed mt-2">
                      {item.desc}
                    </p>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Column: 3 Stat Boxes on Top + Rounded Feature Photo Below */}
        <div className="lg:col-span-7 space-y-5">
          <div className="grid grid-cols-3 gap-3 sm:gap-4">
            {aboutNumbers.map((num) => (
              <div
                key={num.label}
                className="rounded-2xl bg-[#FDF8EC] border border-[#E4D9C5] p-4 sm:p-5"
              >
                <div className="font-display text-2xl sm:text-4xl font-bold text-[#541A55]">
                  {num.value}
                </div>
                <div className="text-[11px] sm:text-xs text-[#665B63] mt-1 leading-snug">
                  {num.label}
                </div>
              </div>
            ))}
          </div>

          <div className="rounded-2xl overflow-hidden aspect-[16/10] bg-[#F4EBDA] border border-[#E4D9C5]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={highlights[activeIdx].photo}
              alt={highlights[activeIdx].title}
              className="w-full h-full object-cover transition-all duration-500"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
