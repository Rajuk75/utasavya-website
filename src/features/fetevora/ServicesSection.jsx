'use client';

import { motion } from 'framer-motion';
import SectionHeader from './SectionHeader';
import PillButton from './PillButton';

const services = [
  {
    num: '01',
    title: 'Full-Service Wedding Planning',
    desc: 'From venue scouting in Udaipur or Goa to ritual timelines, budgets, and vendor orchestration — handled end to end.',
  },
  {
    num: '02',
    title: 'Floral & Mirror-Aisle Design',
    desc: 'Bespoke mandaps, sunlit floral arches, candlelit walkways, and cohesive moodboards tailored to your palette.',
  },
  {
    num: '03',
    title: 'Sangeet, Sound & Production',
    desc: 'Stage choreography, warm ambient lighting, live folk ensembles, and seamless audio-visual execution.',
    featured: true,
  },
  {
    num: '04',
    title: 'Haldi, Mehendi & Intimate Soirées',
    desc: 'Vibrant sunlit courtyard gatherings, artisanal favours, and relaxed daytime hospitality.',
  },
  {
    num: '05',
    title: 'Guest Concierge & Hospitality',
    desc: 'Warm airport welcomes, curated welcome hampers, hotel logistics, and dedicated family coordinators.',
  },
  {
    num: '06',
    title: 'Milestone Birthdays & Anniversaries',
    desc: 'Thoughtfully styled private dinners, garden celebrations, and multi-generational family gatherings.',
  },
];

export default function ServicesSection() {
  return (
    <section
      id="services"
      className="py-16 sm:py-24 px-5 sm:px-8 max-w-[1380px] mx-auto"
    >
      <SectionHeader
        eyebrow="OUR SERVICES"
        headingPrefix="EVERY DETAIL,"
        headingItalic="thoughtfully"
        headingSuffix="CONSIDERED"
        description="Whether you envision a multi-day palace celebration or an intimate courtyard ceremony, our team shapes every layer with clarity."
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {services.map((item, idx) => (
          <motion.article
            key={item.num}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: idx * 0.05 }}
            className={`rounded-2xl p-6 sm:p-8 flex flex-col justify-between gap-6 transition-colors duration-300 ${
              item.featured
                ? 'bg-[#E2E4D9] border border-[#141E16]/30'
                : 'bg-white border border-[#E6E8E2] hover:bg-[#F3F4EE]'
            }`}
          >
            <div>
              <span className="inline-block rounded-full bg-[#E2EEC8] text-[#141E16] px-3 py-1 text-[11px] font-bold tracking-widest mb-5">
                {item.num}
              </span>
              <h3 className="font-display text-xl font-bold text-[#141E16] mb-2.5">
                {item.title}
              </h3>
              <p className="text-sm text-[#6B7068] leading-relaxed">
                {item.desc}
              </p>
            </div>
          </motion.article>
        ))}
      </div>

      <div className="mt-10 text-center">
        <PillButton href="/weddings" variant="dark">
          Find Your Perfect Service
        </PillButton>
      </div>
    </section>
  );
}
