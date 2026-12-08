'use client';

import { motion } from 'framer-motion';
import { performanceData } from '../constants/content';

export default function Performance() {
  const maxVal = Math.max(...performanceData.growth.map((g) => g.value));

  return (
    <section
      id="performance"
      className="relative bg-[#07070a] text-white py-24 sm:py-32 px-6 border-t border-white/10"
    >
      <div className="w-[min(100%-1rem,1320px)] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        <div className="lg:col-span-5">
          <span className="text-xs font-bold uppercase tracking-widest text-amber-300 block mb-2">
            Performance
          </span>
          <h2 className="font-display text-4xl sm:text-5xl font-black tracking-tight text-white mb-5">
            Numbers That Speak
          </h2>
          <p className="text-sm sm:text-base text-zinc-400 leading-relaxed mb-8">
            Consistent year-over-year growth in qualified leads, ROAS efficiency, and campaign profitability.
          </p>

          <div className="grid grid-cols-2 gap-4">
            {performanceData.metrics.map((m) => (
              <div
                key={m.label}
                className="rounded-2xl bg-white/[0.04] border border-white/10 p-5"
              >
                <div className="font-display text-3xl sm:text-4xl font-black text-amber-300">
                  {m.value}
                </div>
                <div className="text-xs text-zinc-400 mt-1.5 leading-snug">
                  {m.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-7 rounded-3xl bg-[#121218] border border-white/10 p-7 sm:p-10">
          <div className="flex items-center justify-between mb-8">
            <h3 className="font-display text-xl font-bold text-white">
              Qualified Leads Growth (Index)
            </h3>
            <span className="text-xs font-semibold text-amber-300 bg-amber-300/10 border border-amber-300/20 px-3 py-1 rounded-full">
              2023 – 2026
            </span>
          </div>

          <div className="space-y-5">
            {performanceData.growth.map((row, i) => {
              const pct = Math.round((row.value / maxVal) * 100);
              return (
                <div key={row.year} className="space-y-2">
                  <div className="flex items-center justify-between text-xs font-semibold">
                    <span className="text-zinc-300">{row.year}</span>
                    <span className="text-amber-300">{row.value}</span>
                  </div>
                  <div className="h-3 w-full rounded-full bg-white/5 overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${pct}%` }}
                      viewport={{ once: true, amount: 0.3 }}
                      transition={{ duration: 0.9, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                      className="h-full rounded-full bg-gradient-to-r from-orange-500 to-amber-300"
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
