'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { packagesData } from '@/constants/utsavya';

export default function PackagesPreview() {
  const themeClasses = {
    classic: 'bg-[#F4EBDA] text-[#241A24] border-[#E4D9C5]',
    gold: 'bg-[#EED185] text-[#241A24] border-[#DFBE68]',
    diamond: 'bg-[#541A55] text-white border-[#541A55]',
  };

  return (
    <section className="py-16 sm:py-24 px-5 sm:px-8 max-w-[1380px] mx-auto border-t border-[#E4D9C5]">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#541A55] block mb-2">
            Packages
          </span>
          <h2 className="font-display text-3xl sm:text-5xl font-bold text-[#541A55]">
            Thoughtful tiers for{' '}
            <span>your celebration</span>
          </h2>
        </div>

        <Link
          href="/packages"
          className="text-xs sm:text-sm font-semibold text-[#541A55] hover:text-[#16271D] underline underline-offset-4 transition-colors"
        >
          Compare
        </Link>
      </div>

      {/* Classic (Cream), Gold (Gold), Diamond (Plum) in exact order */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {packagesData.map((pkg, idx) => {
          const isDiamond = pkg.theme === 'diamond';
          return (
            <motion.div
              key={pkg.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: idx * 0.08 }}
              className={`rounded-3xl border p-7 sm:p-8 flex flex-col justify-between gap-7 ${
                themeClasses[pkg.theme]
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="text-xs font-bold uppercase tracking-widest opacity-80">
                    {pkg.name}
                  </span>
                </div>

                <div
                  className={`font-display text-3xl sm:text-4xl font-bold mb-1.5 ${
                    isDiamond ? 'text-[#EED185]' : 'text-[#541A55]'
                  }`}
                >
                  {pkg.price}
                </div>
                <p className={`text-xs mb-5 ${isDiamond ? 'text-white/80' : 'text-[#665B63]'}`}>
                  {pkg.subtitle}
                </p>

                <ul
                  className={`space-y-2.5 pt-5 border-t text-sm ${
                    isDiamond ? 'border-white/15' : 'border-[#241A24]/15'
                  }`}
                >
                  {pkg.items.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span
                        className={`font-bold ${
                          isDiamond ? 'text-[#EED185]' : 'text-[#541A55]'
                        }`}
                      >
                        ✓
                      </span>
                      <span className={isDiamond ? 'text-white/95' : 'text-[#241A24]'}>
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <Link
                href={`/enquire?package=${pkg.id}`}
                className={`inline-flex items-center justify-center rounded-full py-2.5 px-5 text-xs font-semibold transition-colors ${
                  isDiamond
                    ? 'bg-[#EED185] text-[#541A55] hover:bg-[#FDF8EC]'
                    : 'bg-[#541A55] text-white hover:bg-[#16271D]'
                }`}
              >
                Select
              </Link>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
