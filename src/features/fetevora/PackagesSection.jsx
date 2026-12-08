'use client';

import { motion } from 'framer-motion';
import SectionHeader from './SectionHeader';
import PillButton from './PillButton';

const packages = [
  {
    name: 'The Essentials',
    price: '₹3.5L',
    note: 'Day-of & final-month coordination',
    features: [
      'Complete wedding-week run-sheet & cue timing',
      'Vendor confirmation & walkthroughs',
      'On-ground lead & 3-person coordination team',
      'Family & ritual timeline management',
    ],
    featured: false,
  },
  {
    name: 'The Signature',
    price: '₹8.5L',
    note: 'Full design, styling & wedding management',
    features: [
      'Bespoke floral, mirror-aisle & lighting moodboards',
      'End-to-end vendor curation & budget tracking',
      'Dedicated guest hospitality & RSVP concierge',
      'Full 3-day execution across Haldi, Sangeet & Pheras',
    ],
    featured: true,
  },
  {
    name: 'The Bespoke',
    price: 'Custom',
    note: 'Multi-day destination & palace buyouts',
    features: [
      'Destination scouting in Udaipur, Goa & Jaipur',
      'Custom architectural mandap & stage fabrication',
      'Artist booking, logistics & VIP airport transfers',
      'Unlimited creative consultations & full studio team',
    ],
    featured: false,
  },
];

export default function PackagesSection() {
  return (
    <section className="w-full bg-[#F3F4EE] py-16 sm:py-24 px-5 sm:px-8">
      <div className="max-w-[1380px] mx-auto">
        <SectionHeader
          eyebrow="PACKAGES"
          headingPrefix="SUPPORT THAT FITS YOUR"
          headingItalic="celebration"
          description="Flexible planning tiers designed around how much guidance, styling, and on-ground orchestration your celebration needs."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {packages.map((pkg, idx) => (
            <motion.div
              key={pkg.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: idx * 0.08 }}
              className={`rounded-2xl p-7 sm:p-9 flex flex-col justify-between gap-8 ${
                pkg.featured
                  ? 'bg-[#162219] text-white'
                  : 'bg-white text-[#141E16] border border-[#E6E8E2]'
              }`}
            >
              <div>
                <h3 className="font-display text-xl font-bold mb-1">
                  {pkg.name}
                </h3>
                <p
                  className={`text-xs mb-6 ${
                    pkg.featured ? 'text-[#B8C2B7]' : 'text-[#6B7068]'
                  }`}
                >
                  {pkg.note}
                </p>

                <div
                  className={`font-display text-4xl sm:text-5xl font-bold mb-6 ${
                    pkg.featured ? 'text-[#B8D982]' : 'text-[#141E16]'
                  }`}
                >
                  {pkg.price}
                </div>

                <ul className="space-y-3 border-t border-current/10 pt-6">
                  {pkg.features.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-2.5 text-sm leading-relaxed"
                    >
                      <span
                        className={`w-1.5 h-1.5 rounded-full mt-2 shrink-0 ${
                          pkg.featured ? 'bg-[#B8D982]' : 'bg-[#374D32]'
                        }`}
                      />
                      <span
                        className={
                          pkg.featured ? 'text-white/90' : 'text-[#6B7068]'
                        }
                      >
                        {feat}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <PillButton
                  href="/packages"
                  variant={pkg.featured ? 'lime' : 'dark'}
                >
                  Plan Your Celebration
                </PillButton>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
