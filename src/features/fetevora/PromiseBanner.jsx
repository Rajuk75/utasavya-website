'use client';

import { motion } from 'framer-motion';
import PillButton from './PillButton';
import { EyebrowPill } from './SectionHeader';

export default function PromiseBanner() {
  return (
    <section className="px-3 sm:px-6 py-8 sm:py-12">
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7 }}
        className="relative max-w-[1380px] mx-auto rounded-[24px] sm:rounded-[30px] overflow-hidden min-h-[460px] sm:min-h-[560px] flex items-center justify-center text-center px-6 py-16 bg-[#162219] text-white"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/assets/images/dining-reception.jpg"
          alt="Candlelit wedding dinner reception"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-[#162219]/70" />

        <div className="relative z-10 max-w-2xl mx-auto space-y-6">
          <EyebrowPill dark>OUR PROMISE</EyebrowPill>

          <h2 className="font-display text-4xl sm:text-6xl font-bold tracking-tight leading-[1.05] uppercase">
            THE BEST DAYS ARE{' '}
            <span className="font-serif italic font-normal lowercase text-[#B8D982] tracking-normal">
              felt,
            </span>{' '}
            NOT MANAGED.
          </h2>

          <p className="text-sm sm:text-base text-[#B8C2B7] max-w-lg mx-auto leading-relaxed">
            You deserve to laugh with your cousins, hug your grandparents, and savour every ritual — while we quietly hold the entire timeline behind the scenes.
          </p>

          <div className="pt-2">
            <PillButton href="/enquire" variant="lime">
              Let&apos;s Create Something Meaningful
            </PillButton>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
