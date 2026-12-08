'use client';

import { motion } from 'framer-motion';
import SectionHeader from './SectionHeader';

const reasons = [
  {
    num: '01',
    title: 'Calm, Transparent Planning',
    desc: 'Clear itemized budgets, realistic vendor timelines, and zero last-minute surprises.',
  },
  {
    num: '02',
    title: 'Rooted in Indian Hospitality',
    desc: 'From pheras at sunrise to late-night after-parties, every guest feels genuinely looked after.',
  },
  {
    num: '03',
    title: 'Curated Artisan Network',
    desc: 'Trusted florists, mirror-stage fabricators, chefs, and photographers across India.',
  },
  {
    num: '04',
    title: 'One Dedicated Lead Team',
    desc: 'The same senior planners who design your vision stand beside you on the wedding day.',
  },
  {
    num: '05',
    title: 'Bespoke Aesthetic Direction',
    desc: 'No copy-paste themes — each wedding palette, lighting cue, and table scape is built fresh.',
  },
];

export default function WhyUtsavayaSection() {
  return (
    <section className="px-3 sm:px-6 py-8 sm:py-12">
      <div className="max-w-[1380px] mx-auto rounded-[28px] bg-[#374D32] text-white p-6 sm:p-12 lg:p-16">
        <SectionHeader
          dark
          eyebrow="WHY UTSAVAYA"
          headingPrefix="A THOUGHTFUL PROCESS. A PERSONAL"
          headingItalic="celebration"
          description="We take on a limited number of celebrations each season so your wedding receives unhurried attention from the very first call."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {reasons.map((item, idx) => (
            <motion.div
              key={item.num}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: idx * 0.05 }}
              className="rounded-2xl bg-[#162219] p-6 sm:p-7 flex flex-col justify-between gap-6"
            >
              <div>
                <span className="inline-block rounded-full bg-white/10 text-[#B8D982] px-3 py-1 text-[11px] font-bold tracking-widest mb-4">
                  {item.num}
                </span>
                <h3 className="font-display text-lg sm:text-xl font-bold text-white mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-[#B8C2B7] leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </motion.div>
          ))}

          {/* 6th Lime Highlight Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.25 }}
            className="rounded-2xl bg-[#B8D982] text-[#141E16] p-6 sm:p-7 flex flex-col justify-between"
          >
            <div>
              <div className="font-display text-3xl sm:text-4xl font-bold">
                2–3 days
              </div>
              <p className="text-sm text-[#141E16]/80 mt-2 leading-relaxed">
                Our typical reply time to every new wedding &amp; event inquiry.
              </p>
            </div>
            <div className="flex items-end gap-1.5 mt-6">
              {Array.from({ length: 8 }).map((_, i) => (
                <span
                  key={i}
                  className={`w-1.5 h-5 rounded-full ${
                    i < 6 ? 'bg-[#162219]' : 'bg-[#162219]/20'
                  }`}
                />
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
