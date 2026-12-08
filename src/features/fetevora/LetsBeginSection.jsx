'use client';

import { motion } from 'framer-motion';
import PillButton from './PillButton';
import { EyebrowPill } from './SectionHeader';

const tags = [
  'FULL-SERVICE',
  'DESIGN & STYLING',
  'DAY COORDINATION',
  'DESTINATION',
];

export default function LetsBeginSection() {
  return (
    <section className="px-3 sm:px-6 py-8 sm:py-12">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.65 }}
        className="max-w-[1380px] mx-auto rounded-[28px] bg-[#E2EEC8] text-[#141E16] p-6 sm:p-12 lg:p-16"
      >
        {/* Top Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-10 border-b border-[#141E16]/15">
          <div className="lg:col-span-7 space-y-4">
            <EyebrowPill>LET&apos;S BEGIN</EyebrowPill>
            <h2 className="font-display text-3xl sm:text-5xl lg:text-[3.5rem] font-bold tracking-tight leading-[1.06] uppercase">
              LET&apos;S MAKE ROOM FOR THE MOMENTS{' '}
              <span className="font-serif italic font-normal lowercase text-[#4B6B3C] tracking-normal">
                that matter
              </span>
            </h2>
          </div>

          <div className="lg:col-span-5 space-y-5">
            <p className="text-sm sm:text-base text-[#141E16]/80 leading-relaxed">
              Tell us your preferred dates, city, and vision — we&apos;ll respond within 2–3 days with next steps for a calm introductory call.
            </p>
            <PillButton href="/enquire" variant="dark">
              Tell Us Your Plans
            </PillButton>
          </div>
        </div>

        {/* Bottom Split */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-20 h-14 rounded-xl overflow-hidden shrink-0 bg-white">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/assets/images/arrival-arch.jpg"
                alt="Now booking 2026 & 2027"
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <div className="text-[11px] font-bold uppercase tracking-widest text-[#4B6B3C]">
                NOW BOOKING
              </div>
              <div className="font-display text-xl font-bold text-[#141E16]">
                2026 &amp; 2027
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full bg-white text-[#141E16] px-4 py-1.5 text-[11px] font-bold uppercase tracking-widest"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
