'use client';

import { motion } from 'framer-motion';
import SectionHeader from './SectionHeader';

const steps = [
  {
    step: 'STEP 01',
    title: 'Discovery & Vision Call',
    desc: 'We listen to your story, guest count, preferred cities, and the feeling you want each function to carry.',
  },
  {
    step: 'STEP 02',
    title: 'Concept, Budget & Venue Match',
    desc: 'Receive a tailored aesthetic moodboard, transparent budget blueprint, and curated venue shortlist.',
  },
  {
    step: 'STEP 03',
    title: 'Design, Vendors & Logistics',
    desc: 'We lock trusted florists, lighting, hospitality, and ritual timelines with calm weekly check-ins.',
  },
  {
    step: 'STEP 04',
    title: 'Your Day, Fully Felt',
    desc: 'Our on-ground team orchestrates every cue seamlessly while you and your family soak in the celebration.',
    dark: true,
  },
];

export default function HowItWorksSection() {
  return (
    <section className="py-16 sm:py-24 px-5 sm:px-8 max-w-[1380px] mx-auto">
      <SectionHeader
        eyebrow="HOW IT WORKS"
        headingPrefix="A CLEAR PATH TO"
        headingItalic="YOUR KIND OF beautiful"
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Left: Large Rounded Wedding Photo */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65 }}
          className="lg:col-span-5 rounded-2xl overflow-hidden min-h-[360px] bg-[#F3F4EE]"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/assets/images/haldi-chhatri.jpg"
            alt="Haldi celebration decor"
            className="w-full h-full object-cover"
          />
        </motion.div>

        {/* Right: 4 Stacked Step Cards */}
        <div className="lg:col-span-7 flex flex-col gap-4">
          {steps.map((s, idx) => (
            <motion.div
              key={s.step}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.06 }}
              className={`rounded-2xl p-6 sm:p-7 border ${
                s.dark
                  ? 'bg-[#162219] text-white border-[#162219]'
                  : 'bg-[#F3F4EE] text-[#141E16] border-[#E6E8E2]'
              }`}
            >
              <span
                className={`inline-block rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-widest mb-3 ${
                  s.dark
                    ? 'bg-white/10 text-[#B8D982]'
                    : 'bg-[#E2EEC8] text-[#141E16]'
                }`}
              >
                {s.step}
              </span>
              <h3 className="font-display text-lg sm:text-xl font-bold mb-1.5">
                {s.title}
              </h3>
              <p
                className={`text-sm leading-relaxed ${
                  s.dark ? 'text-[#B8C2B7]' : 'text-[#6B7068]'
                }`}
              >
                {s.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
