'use client';

import { motion } from 'framer-motion';
import SectionHeader from './SectionHeader';
import PillButton from './PillButton';

const articles = [
  {
    category: 'WEDDING STYLE',
    readTime: '4 MIN READ',
    title: 'Why Open-Sky Mirror Aisles Transform Daytime Pheras',
    excerpt:
      'Reflecting natural sunlight, floral arches, and sky creates effortless depth without heavy artificial structures.',
    image: '/assets/images/hero-wedding-mirror.jpg',
  },
  {
    category: 'PLANNING ADVICE',
    readTime: '5 MIN READ',
    title: 'Building a Calm 3-Day Destination Wedding Timeline',
    excerpt:
      'How spacing out your Haldi, Mehendi, and Sangeet gives families room to actually breathe and enjoy.',
    image: '/assets/images/mehendi-lawn.jpg',
  },
  {
    category: 'GUEST EXPERIENCE',
    readTime: '3 MIN READ',
    title: 'Small Hospitality Touches Guests Remember Forever',
    excerpt:
      'From handwritten welcome notes to midnight chai counters after the sangeet, warmth lives in the details.',
    image: '/assets/images/birthday-aangan.jpg',
  },
];

export default function JournalSection() {
  return (
    <section className="py-16 sm:py-24 px-5 sm:px-8 max-w-[1380px] mx-auto">
      <SectionHeader
        eyebrow="THE GALLERY"
        headingPrefix="A LITTLE INSPIRATION FOR YOUR"
        headingItalic="forever"
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {articles.map((post, idx) => (
          <motion.article
            key={post.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: idx * 0.08 }}
            className="group rounded-2xl bg-white border border-[#E6E8E2] p-4 flex flex-col gap-4"
          >
            <div className="rounded-xl overflow-hidden aspect-[16/10] bg-[#F3F4EE]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={post.image}
                alt={post.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>

            <div className="flex items-center justify-between gap-2 px-1">
              <span className="rounded-full bg-[#E2EEC8] text-[#141E16] px-3 py-1 text-[10px] font-bold uppercase tracking-widest">
                {post.category}
              </span>
              <span className="text-[11px] font-semibold uppercase tracking-wider text-[#6B7068]">
                {post.readTime}
              </span>
            </div>

            <div className="px-1 pb-2">
              <h3 className="font-display text-lg font-bold text-[#141E16] mb-2 leading-snug">
                {post.title}
              </h3>
              <p className="text-sm text-[#6B7068] leading-relaxed line-clamp-3">
                {post.excerpt}
              </p>
            </div>
          </motion.article>
        ))}
      </div>

      <div className="mt-10 text-center">
        <PillButton href="/gallery" variant="dark">
          Explore the Gallery
        </PillButton>
      </div>
    </section>
  );
}
