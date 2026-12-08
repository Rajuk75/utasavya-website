'use client';

import { motion } from 'framer-motion';
import SectionHeader from './SectionHeader';
import PillButton from './PillButton';

const stories = [
  {
    location: 'UDAIPUR, RAJASTHAN',
    title: 'Ananya & Kabir',
    desc: 'A sunlit lakeside mandap with mirror pillars, ivory mogra garlands, and a three-day palace celebration.',
    image: '/assets/images/mandap-hall.jpg',
  },
  {
    location: 'NEW DELHI, NCR',
    title: 'Meera & Vivaan',
    desc: 'A candlelit sangeet pavilion, live Sufi ensemble, and contemporary glasshouse reception for 280 guests.',
    image: '/assets/images/sangeet-night.jpg',
  },
  {
    location: 'SOUTH GOA, INDIA',
    title: 'Riya & Dev',
    desc: 'An airy coastal mehendi lawn, tropical brass accents, and sunset pheras overlooking the sea.',
    image: '/assets/images/mehendi-lawn.jpg',
  },
];

export default function PortfolioSection() {
  return (
    <section className="py-16 sm:py-24 px-5 sm:px-8 max-w-[1380px] mx-auto">
      <SectionHeader
        eyebrow="PORTFOLIO"
        headingPrefix="LOVE STORIES, TOLD IN"
        headingItalic="details"
        description="A glimpse into recent weddings and family celebrations shaped with floral artistry and quiet precision."
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stories.map((item, idx) => (
          <motion.article
            key={item.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: idx * 0.08 }}
            className="group rounded-2xl bg-white border border-[#E6E8E2] p-4 flex flex-col gap-4"
          >
            <div className="relative rounded-xl overflow-hidden aspect-[4/4.3] bg-[#F3F4EE]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <span className="absolute top-3 left-3 rounded-full bg-white/95 text-[#141E16] px-3 py-1 text-[10px] font-bold uppercase tracking-widest shadow-sm">
                {item.location}
              </span>
            </div>

            <div className="px-1 pb-2">
              <h3 className="font-display text-xl font-bold text-[#141E16] mb-1.5">
                {item.title}
              </h3>
              <p className="text-sm text-[#6B7068] leading-relaxed line-clamp-2">
                {item.desc}
              </p>
            </div>
          </motion.article>
        ))}
      </div>

      <div className="mt-10 text-center">
        <PillButton href="/gallery" variant="dark">
          Plan Your Celebration
        </PillButton>
      </div>
    </section>
  );
}
