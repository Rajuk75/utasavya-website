'use client';

import { motion } from 'framer-motion';
import SectionHeader from './SectionHeader';
import PillButton from './PillButton';

function ProgressBars({ filled = 4, activeColor = 'bg-[#162219]', trackColor = 'bg-[#162219]/20' }) {
  return (
    <div className="flex items-end gap-1.5 mt-4">
      {Array.from({ length: 8 }).map((_, i) => (
        <span
          key={i}
          className={`w-1.5 h-5 rounded-full ${
            i < filled ? activeColor : trackColor
          }`}
        />
      ))}
    </div>
  );
}

export default function PhilosophySection() {
  return (
    <section className="py-16 sm:py-24 px-5 sm:px-8 max-w-[1380px] mx-auto">
      <SectionHeader
        eyebrow="OUR PHILOSOPHY"
        headingPrefix="A CELEBRATION THAT"
        headingItalic="feels like you"
        description="Every family carries its own warmth, traditions, and rhythm. We design celebrations that honour your roots without feeling scripted — so you can stay present in every moment."
        cta={
          <PillButton href="/about" variant="dark">
            Get to Know Utsavaya
          </PillButton>
        }
      />

      {/* 3-Column Asymmetric Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {/* Col 1: Tall Photo + Overlaid White Stat Card */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65 }}
          className="relative rounded-2xl overflow-hidden min-h-[380px] sm:min-h-[460px] bg-[#F3F4EE]"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/assets/images/arrival-arch.jpg"
            alt="Floral mirror arch decor"
            className="w-full h-full object-cover"
          />
          <div className="absolute bottom-4 left-4 right-4 sm:right-auto sm:max-w-[260px] rounded-2xl bg-white p-5 shadow-sm border border-[#E6E8E2]">
            <div className="font-display text-3xl sm:text-4xl font-bold text-[#141E16]">
              100%
            </div>
            <p className="text-xs text-[#6B7068] mt-1 leading-relaxed">
              Personal approach, for every couple &amp; family we plan with.
            </p>
          </div>
        </motion.div>

        {/* Col 2: Tall Photo */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, delay: 0.08 }}
          className="rounded-2xl overflow-hidden min-h-[380px] sm:min-h-[460px] bg-[#F3F4EE]"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/assets/images/mandap-courtyard.jpg"
            alt="Royal outdoor mandap courtyard"
            className="w-full h-full object-cover"
          />
        </motion.div>

        {/* Col 3: Stacked 2 Stat Cards */}
        <div className="flex flex-col gap-5">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: 0.14 }}
            className="flex-1 rounded-2xl bg-[#F3F4EE] border border-[#E6E8E2] p-6 sm:p-7 flex flex-col justify-between"
          >
            <div>
              <div className="font-display text-4xl sm:text-5xl font-bold text-[#141E16]">
                50+
              </div>
              <p className="text-sm text-[#6B7068] mt-1.5">
                Celebrations imagined &amp; crafted across India
              </p>
            </div>
            <ProgressBars filled={5} />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: 0.2 }}
            className="flex-1 rounded-2xl bg-[#162219] text-white p-6 sm:p-7 flex flex-col justify-between"
          >
            <div>
              <div className="font-display text-4xl sm:text-5xl font-bold text-white">
                12
              </div>
              <p className="text-sm text-[#B8C2B7] mt-1.5">
                Trusted floral, culinary &amp; production partners
              </p>
            </div>
            <ProgressBars
              filled={4}
              activeColor="bg-[#B8D982]"
              trackColor="bg-white/15"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
