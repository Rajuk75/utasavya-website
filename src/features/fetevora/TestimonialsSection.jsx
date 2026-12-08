'use client';

import { motion } from 'framer-motion';
import SectionHeader from './SectionHeader';

const testimonials = [
  {
    quote:
      'Utsavaya turned our three-day Udaipur wedding into the calmest, happiest weekend of our lives. Every floral detail felt straight out of a dream.',
    couple: 'Ananya & Kabir',
    meta: 'PALACE WEDDING · UDAIPUR',
  },
  {
    quote:
      'Our families actually got to enjoy every ritual without worrying about a single vendor call. Their hospitality team was extraordinary.',
    couple: 'Meera & Vivaan',
    meta: 'SANGEET & RECEPTION · NEW DELHI',
  },
  {
    quote:
      'From the mirror aisle under the open sky to the candlelit coastal dinner, they understood our exact taste from day one.',
    couple: 'Riya & Dev',
    meta: 'DESTINATION WEDDING · SOUTH GOA',
  },
];

export default function TestimonialsSection() {
  return (
    <section className="py-16 sm:py-24 px-5 sm:px-8 max-w-[1380px] mx-auto">
      <SectionHeader
        eyebrow="KIND WORDS"
        headingPrefix="KIND WORDS, LASTING"
        headingItalic="memories"
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {testimonials.map((t, idx) => (
          <motion.div
            key={t.couple}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: idx * 0.08 }}
            className="rounded-2xl bg-[#F3F4EE] border border-[#E6E8E2] p-6 sm:p-8 flex flex-col justify-between gap-6"
          >
            <div>
              <div className="flex items-center gap-1.5 mb-5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <span
                    key={i}
                    className="w-2 h-2 rounded-full bg-[#162219]"
                  />
                ))}
              </div>
              <p className="text-sm sm:text-base text-[#141E16] leading-relaxed">
                &ldquo;{t.quote}&rdquo;
              </p>
            </div>

            <div className="pt-4 border-t border-[#E6E8E2]">
              <div className="font-display font-bold text-sm text-[#141E16]">
                {t.couple}
              </div>
              <div className="text-[11px] font-semibold uppercase tracking-widest text-[#6B7068] mt-0.5">
                {t.meta}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
