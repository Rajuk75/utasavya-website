'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { countdownConfig } from '@/constants/utsavya';

function getRemaining(targetIso) {
  const diff = new Date(targetIso).getTime() - Date.now();
  if (!Number.isFinite(diff) || diff <= 0) return null;
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return { days, hours, minutes, seconds };
}

export default function CountdownSection() {
  const [timeLeft, setTimeLeft] = useState(() => getRemaining(countdownConfig.targetDate));

  useEffect(() => {
    const id = window.setInterval(() => {
      setTimeLeft(getRemaining(countdownConfig.targetDate));
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <section
      id="countdown"
      className="bg-[#FDF8EC] py-14 sm:py-20 px-5 sm:px-8 border-b border-[#E4D9C5]"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.65 }}
        className="max-w-4xl mx-auto text-center space-y-6"
      >
        <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#541A55] block">
          {countdownConfig.eyebrow}
        </span>

        <h2 className="font-display text-3xl sm:text-5xl font-bold text-[#541A55]">
          {countdownConfig.heading}{' '}
          <span>{countdownConfig.italicWord}</span>
        </h2>

        {timeLeft ? (
          <div className="grid grid-cols-4 gap-3 sm:gap-5 max-w-xl mx-auto pt-2">
            {[
              { label: 'Days', value: timeLeft.days },
              { label: 'Hours', value: timeLeft.hours },
              { label: 'Minutes', value: timeLeft.minutes },
              { label: 'Seconds', value: timeLeft.seconds },
            ].map((unit) => (
              <div
                key={unit.label}
                className="rounded-2xl bg-[#F4EBDA] border border-[#EED185] py-4 px-2 sm:py-6"
              >
                <div className="font-display text-2xl sm:text-4xl font-bold text-[#541A55] tabular-nums">
                  {String(unit.value).padStart(2, '0')}
                </div>
                <div className="text-[10px] sm:text-xs font-semibold uppercase tracking-widest text-[#665B63] mt-1">
                  {unit.label}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="inline-block rounded-full bg-[#EED185] text-[#541A55] px-6 py-2.5 text-sm font-bold uppercase tracking-widest">
            {countdownConfig.fallbackMessage}
          </div>
        )}

        <div className="pt-2">
          <Link
            href="/enquire"
            className="inline-flex items-center justify-center rounded-full bg-[#541A55] hover:bg-[#EED185] text-white hover:text-[#541A55] px-6 py-2.5 text-xs sm:text-sm font-semibold transition-colors"
          >
            Book Date
          </Link>
        </div>
      </motion.div>
    </section>
  );
}
